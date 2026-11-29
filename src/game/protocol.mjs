/* 国服（bilibili）《闪耀！优俊少女》客户端协议
 *
 * 来源：mikumifa/UmaShow 的 SuccessionGameClient.ts，逐行对应移植（MIT 级别的社区实现，
 * 已经在实际使用）。这里只做两件事：把明文 msgpack 加密成 AES-CBC 包，把响应解回来。
 *
 * 请求包结构（base64 之后）：
 *   4B  魔数 40 00 00 00
 *   32B header = (sid||udid) XOR COMMON_HEADER XOR random32
 *   32B random32
 *   nB  AES-128-CBC(msgpack(payload), key=md5hex(sid+H2), iv=md5hex(udid+H2))
 *
 * 响应包结构：
 *   36B 头（4 魔数 + 32 校验），之后是同样 key/iv 的密文
 */

import { createCipheriv, createDecipheriv, createHash, randomUUID } from 'node:crypto';
import { decode, encode } from '@msgpack/msgpack';

export const GAME_HOST = 'https://le1-prod-bili-gs-uma.bilibiligame.net';
export const LOGIN_HOST = 'https://line1-sdk-center-login-sh.biligame.net';

/* 客户端协议版本。游戏更新后这七个值要一起换，换错 = 服务器直接拒（返回空/400）。 */
export const PROTO = {
  appVer: '2.0.2',
  appVerCode: '11150',
  resVer: '10012300:TS7TsHl6FUZl',
  commonHeader: '241901334bb4452e6289d5b4679087fb390e4fec5593690e1d7f8a5aa6bbe4b3',
  commonHeader2: 'f7dc31fbbb5686c9a464a21a0540dbc4c61ce149',
  sidSuffix: 'sK5R8VeFU4',
  loginSignKey: '2a7ee43463114270bf2620ae5d6d59c4',
};

/* ---- 十六进制 / 摘要 ---- */

const javaHexDigit = (c) => {
  if (c >= '0' && c <= '9') return c.charCodeAt(0) - 48;
  const l = c.toLowerCase();
  if (l >= 'a' && l <= 'f') return l.charCodeAt(0) - 87;
  return -1;
};

/** 把十六进制字符串按 Java 的写法转字节；奇数长度时丢掉最后一个字符 */
function hexToBytes(value) {
  const out = Buffer.alloc(Math.floor(value.length / 2));
  for (let i = 0; i < out.length; i += 1) {
    const o = i * 2;
    out[i] = ((javaHexDigit(value[o]) << 4) + javaHexDigit(value[o + 1])) & 0xff;
  }
  return out;
}

const md5 = (v) => createHash('md5').update(v).digest('hex');

/** md5(把字符串当十六进制解析出来的字节) —— 协议里所有密钥都这么绕一层 */
const md5HexBytes = (v) => md5(hexToBytes(v));

const getSid = (raw) => md5(`${raw}${PROTO.sidSuffix}`);

/** 会话 SID 是确定值：md5(viewer_id + device_id 小写无横线 + 后缀)。
 *  游戏客户端每次登录都这么算，所以不必靠服务器发。
 */
export function sessionSid(viewerId, deviceId) {
  return getSid(`${viewerId}${String(deviceId).toLowerCase()}`);
}

function xorBuffers(a, b, c) {
  return Buffer.from(a.map((v, i) => v ^ b[i] ^ c[i]));
}

const aesKey = (sid, _udid) => hexToBytes(md5HexBytes(`${sid}${PROTO.commonHeader2}`));
const aesIv = (_sid, udid) => hexToBytes(md5HexBytes(`${udid}${PROTO.commonHeader2}`));

/* ---- 登录签名（SDK 层，不是游戏层） ---- */

function loginSign(pairs) {
  const m = new Map(pairs);
  const joined = [...m.keys()]
    .sort()
    .map((k) => m.get(k) || '')
    .join('');
  return md5(`${joined}${PROTO.loginSignKey}`);
}

/* ---- 请求 / 响应 ---- */

export function encryptRequest(user, payload) {
  const cipher = createCipheriv('aes-128-cbc', aesKey(user.sid, user.udid), aesIv(user.sid, user.udid));
  const encrypted = Buffer.concat([cipher.update(Buffer.from(encode(payload))), cipher.final()]);
  const randomData = `${md5(randomUUID())}${md5(randomUUID())}`;
  const header = xorBuffers(
    hexToBytes(`${user.sid}${user.udid}`),
    hexToBytes(PROTO.commonHeader),
    hexToBytes(randomData),
  );
  return Buffer.concat([
    Buffer.from('40000000', 'hex'),
    header,
    hexToBytes(randomData),
    encrypted,
  ]).toString('base64');
}

export function decryptResponse(user, text) {
  const raw = Buffer.from(String(text).trim(), 'base64');
  const enc = raw.subarray(36);
  if (!enc.length || enc.length % 16 !== 0) {
    throw new Error(`响应不是合法密文（${raw.length} 字节），多半是协议版本过期`);
  }
  const d = createDecipheriv('aes-128-cbc', aesKey(user.sid, user.udid), aesIv(user.sid, user.udid));
  const packed = Buffer.concat([d.update(enc), d.final()]);
  return decode(packed, {
    mapKeyConverter: (k) => (typeof k === 'string' || typeof k === 'number' ? k : String(k)),
  });
}

/* 游戏服务器要求 buma_client_time 是带 +08:00 的本地时间，不是 UTC */
function bumaClientTime() {
  const now = new Date(Date.now() + 8 * 3600 * 1000);
  return `${now.toISOString().replace('Z', '')}+08:00`;
}

/* ---- 客户端 ---- */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export class UmaClient {
  /**
   * @param {{uid:string, accessKey:string, session?:object, onProgress?:Function}} opts
   */
  constructor({ uid, accessKey, session = null, onProgress = null, onSession = null } = {}) {
    const deviceId = session?.device_id || randomUUID().toUpperCase();
    this.onProgress = onProgress;
    this.onSession = onSession;
    this.user = {
      uid: String(uid),
      accessKey: String(accessKey),
      appVer: session?.app_ver || PROTO.appVer,
      appVerCode: session?.app_ver_code || PROTO.appVerCode,
      resVer: session?.res_ver || PROTO.resVer,
      deviceId,
      udid: session?.udid || deviceId.replace(/-/g, '').toLowerCase(),
      sid: session?.sid || '',
      bumaOpenId: session?.buma_open_id || '0',
      viewerId: session?.viewer_id || '0',
    };
    this.lastRequestAt = 0;
    this.callTail = Promise.resolve();
    this.uncertain = false;
    this.confirmed = false;
  }

  get session() {
    return {
      uid: this.user.uid,
      access_key: this.user.accessKey,
      app_ver: this.user.appVer,
      app_ver_code: this.user.appVerCode,
      res_ver: this.user.resVer,
      device_id: this.user.deviceId,
      udid: this.user.udid,
      sid: this.user.sid,
      buma_open_id: this.user.bumaOpenId,
      viewer_id: this.user.viewerId,
      captured_at: new Date().toISOString(),
    };
  }

  get viewerId() {
    return this.user.viewerId;
  }

  devicePayload(viewerId) {
    return {
      viewer_id: viewerId ?? Number(this.user.viewerId),
      device: 2,
      device_id: this.user.udid,
      device_name: 'Redmi 22041211A',
      graphics_device_name: 'Adreno (TM) 640',
      ip_address: '10.0.2.15',
      platform_os_version: 'Android OS 12 / API-32 (V417IR/1598)',
      carrier: 'Redmi',
      keychain: 0,
      locale: 'JPN',
      button_info: '',
      dmm_viewer_id: null,
      dmm_onetime_token: null,
      buma_viewer_id: null,
      channel: '1',
      buma_client_time: bumaClientTime(),
      b_zone: 'CN',
      b_device_type: 2,
    };
  }

  async oauthLogin() {
    const path = '/api/external/user.token.oauth.login/v3';
    const pairs = [
      ['bd_id', 'E1E49DA4-10E5-4C05-9D5B-41906D6E9F90-47D49F88-4869-43CA-9320-B71'],
      ['c', '1'],
      ['channel_id', '1000'],
      ['domain', 'line1-sdk-center-login-sh.biligame.net'],
      ['domain_switch_count', '0'],
      ['game_id', '125'],
      ['merchant_id', '1'],
      ['access_key', this.user.accessKey],
      ['uid', this.user.uid],
      ['req_method', path],
      ['request_id', randomUUID().toLowerCase()],
      ['sdk_log_type', '3'],
      ['sdk_type', '2'],
      ['sdk_ver', '5.9.5'],
      ['server_id', '5478'],
      ['timestamp', String(Date.now())],
      ['udid', this.user.deviceId],
      ['version', '3'],
    ];
    pairs.push(['sign', loginSign(pairs)]);
    let res;
    try {
      res = await fetch(`${LOGIN_HOST}${path}`, {
        method: 'POST',
        headers: {
          Accept: '*/*',
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'Mozilla/5.0 BSGameSDK',
        },
        body: new URLSearchParams(pairs).toString(),
        // 不设超时的话，B站/游戏接口一旦挂住这个 Promise 永远不落地，
        // 真跑任务就永久占着串行队列（2026-11-19 02:02 起队列死锁就是这么来的）
        signal: AbortSignal.timeout(30_000),
      });
    } catch (e) {
      if (e?.name === 'TimeoutError' || e?.name === 'AbortError') {
        throw new Error('B站登录超时（30 秒没响应）');
      }
      throw e;
    }
    if (!res.ok) throw new Error(`B站登录失败：HTTP ${res.status}`);
    const j = await res.json().catch(() => null);
    if (!j) throw new Error('B站登录返回了无法识别的数据');
    if (Number(j.code) !== 0) {
      const code = String(j.code ?? '');
      if (['200007', '200000', '-500'].includes(code)) {
        throw new Error('access_key 已失效或被风控要求验证码，请重新登录');
      }
      throw new Error(`B站登录失败：${j.message || code}`);
    }
    this.user.accessKey = String(j.access_key || this.user.accessKey);
    this.user.uid = String(j.uid || this.user.uid);
    this.user.bumaOpenId = this.user.uid;
  }

  async postGame(endpoint, payload) {
    const body = encryptRequest(this.user, payload);
    let res;
    try {
      res = await fetch(`${GAME_HOST}/${endpoint}`, {
        method: 'POST',
        headers: {
          Accept: '*/*',
          'APP-VER': this.user.appVer,
          'APP-VER-CODE': this.user.appVerCode,
          'BUMA-OPEN-ID': this.user.bumaOpenId,
          'BUMA-RID': md5HexBytes(randomUUID()),
          'BX-Accept-Language': 'zh',
          'Content-Type': 'application/x-msgpack',
          Device: '2',
          'Device-SubType': '1',
          'RES-VER': this.user.resVer,
          SID: this.user.sid,
          'User-Agent': 'UnityPlayer/2020.3.49f1 (UnityWebRequest/1.0, libcurl/7.84.0-DEV)',
          ViewerID: this.user.viewerId,
          'X-Ba-Catch-Control': 'no-cache',
          'X-Ba-Charset': 'utf8',
          'X-Unity-Version': '2020.3.49f1',
        },
        body,
        // 同上：无超时的 fetch 会把整条串行队列一起拖死
        signal: AbortSignal.timeout(45_000),
      });
    } catch (e) {
      if (e?.name === 'TimeoutError' || e?.name === 'AbortError') {
        this.uncertain = true;
        throw new Error(`${endpoint} 请求超时（45 秒没响应）`);
      }
      throw e;
    }
    if (!res.ok) {
      this.uncertain = true;
      throw new Error(`${endpoint} 网络请求失败：HTTP ${res.status}`);
    }
    const text = await res.text();
    let parsed;
    try {
      parsed = decryptResponse(this.user, text);
    } catch (e) {
      this.uncertain = true;
      throw new Error(`${endpoint} 响应无法解密：${e.message}`);
    }
    this.confirmed = true;
    const rawSid = parsed?.data_headers?.sid;
    if (rawSid) this.user.sid = getSid(String(rawSid));
    if (parsed?.data?.resource_version) this.user.resVer = String(parsed.data.resource_version);
    // SID 每次响应都会推进，落盘晚一步会话就废了
    this.onSession?.(this.session);

    const headers = parsed?.data_headers || {};
    const resultCode = Number(headers.result_code ?? parsed?.response_code ?? 0);
    const okCode = parsed?.response_code === 1 && (resultCode === 0 || resultCode === 1);
    if (!okCode) {
      const msg = String(parsed?.message || parsed?.data?.error_message || `错误码 ${resultCode}`);
      const err = new Error(`${endpoint} 请求失败：${msg}（${resultCode}）`);
      err.resultCode = resultCode;
      err.payload = parsed; // 排查用：保留服务器原始响应，别只看错误码
      throw err;
    }
    return parsed;
  }

  /** 一次只发一个包：SID 会被每个响应推进，并发会互相撞掉 */
  async call(endpoint, args = {}) {
    const prev = this.callTail;
    let release = () => {};
    this.callTail = new Promise((r) => (release = r));
    await prev;
    try {
      if (this.uncertain) throw new Error('上一个请求状态未确认，请重新登录');
      const wait = Date.now() - this.lastRequestAt;
      if (wait < 160) await sleep(160 - wait);
      this.lastRequestAt = Date.now();
      return await this.postGame(endpoint, { ...args, ...this.devicePayload() });
    } finally {
      release();
    }
  }

  async login() {
    this.onProgress?.('正在验证 B 站凭据');
    this.user.sid = getSid(`${this.user.viewerId}${this.user.deviceId.toLowerCase()}`);
    await this.oauthLogin();

    this.onProgress?.('正在建立游戏会话');
    const signup = await this.postGame('tool/signup', {
      ...this.devicePayload(0),
      credential: '',
      error_code: 0,
      error_message: '',
      attestation_type: 2,
      buma_uid: this.user.uid,
      buma_access_token: this.user.accessKey,
    });
    this.user.viewerId = String(signup?.data?.viewer_id || '0');
    if (this.user.viewerId === '0') throw new Error('游戏登录没有返回 viewer_id');
    this.user.sid = getSid(`${this.user.viewerId}${this.user.deviceId.toLowerCase()}`);
    await this.postGame('tool/start_session', this.devicePayload());
    this.onProgress?.(`已登录，viewer_id = ${this.user.viewerId}`);
    return this.call('load/index', { adid: '' });
  }

  /* ---- 业务接口 ---- */

  /** 按玩家 ID 查他的「练习搭档」代表马娘 */
  async searchPlayer(viewerId) {
    const r = await this.call('friend/search', { friend_viewer_id: Number(viewerId) });
    return r.data || {};
  }

  /** 练习赛入口数据（含已有的练习搭档列表） */
  async practiceIndex() {
    const r = await this.call('practice_race/index');
    return r.data || {};
  }

  /** 任意接口，给排查用 */
  async raw(endpoint, args = {}) {
    return this.call(endpoint, args);
  }
}
