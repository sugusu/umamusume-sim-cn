/* B 站游戏 SDK 短信登录（国服）
 *
 * 来源：mikumifa/UmaShow 的 src/autouma/bilibiliSms.ts。
 * 用途只有一个：用手机号 + 短信验证码换出一对 (uid, access_key)，
 * 之后就能像游戏客户端一样登录，不需要 root、不需要抓包。
 */

import { createHash, randomUUID } from 'node:crypto';

const HOST = 'https://line1-sdk-center-login-sh.biligame.net';
const APP_KEY = '489185c6fdfd47f192d85f12ed7b35f4';
const RSA_N = BigInt(
  '0x9bd251710f53895feb03bc6d679fe4068bde702113fbd58d2bda3b38ecd8139989cc28ab7055b45d729bdcfcc61e3903f539409471008125a296a53b6cb887853e05d8948abb968a0aab12f9c73076aae1008a745545359a3e90f9bf445ee27e1be9266612be018d583642156b544f201d6905425459c1fe5fe93aeb91d3fe05',
);
const RSA_E = 65537n;

const md5 = (s) => createHash('md5').update(s, 'utf8').digest('hex');

export function commonFields({ countryCode = '86', deviceId: fixed } = {}) {
  const deviceId = fixed || randomUUID().replace(/-/g, '').toUpperCase();
  return {
    cur_buvid: deviceId,
    old_buvid: deviceId,
    udid: deviceId,
    bd_id: randomUUID(),
    app_id: '6321',
    game_id: '6321',
    server_id: '5477',
    sdk_ver: '6.28.0',
    app_ver: '2.0.2',
    version_code: '11150',
    channel_id: '1',
    sdk_type: '1',
    merchant_id: '1',
    platform: '3',
    platform_type: '3',
    apk_sign: '4502a02a00395dec05a4134ad593224d',
    version: '3',
    domain_switch_count: '0',
    country_code: countryCode,
    domain: 'line1-sdk-center-login-sh.biligame.net',
    original_domain: HOST,
    sdk_log_type: '1',
    current_env: '0',
  };
}

/** 签名：排除几个字段后，按键名排序、只取值、拼接，再 md5(… + APP_KEY) */
export function signForm(fields) {
  const excluded = new Set(['feign_sign', 'item_desc', 'item_name', 'token', 'sign']);
  const joined = Object.keys(fields)
    .filter((k) => !excluded.has(k.toLowerCase()))
    .sort()
    .map((k) => fields[k] || '')
    .join('');
  return md5(`${joined}${APP_KEY}`);
}

const toB64 = (bytes) => Buffer.from(bytes).toString('base64');

function bytesToBigInt(bytes) {
  let v = 0n;
  for (const b of bytes) v = (v << 8n) | BigInt(b);
  return v;
}

function bigIntToBytes(value, length) {
  const out = new Uint8Array(length);
  let rest = value;
  for (let i = length - 1; i >= 0; i -= 1) {
    out[i] = Number(rest & 0xffn);
    rest >>= 8n;
  }
  return out;
}

function modPow(base, exp, mod) {
  let result = 1n;
  let factor = base % mod;
  let power = exp;
  while (power > 0n) {
    if (power & 1n) result = (result * factor) % mod;
    factor = (factor * factor) % mod;
    power >>= 1n;
  }
  return result;
}

/** SDK 用 RSA/ECB/PKCS1Padding；WebCrypto 不提供这个老模式，只能自己拼块再做大数幂 */
export function feignSign(sign) {
  const msg = Buffer.from(sign, 'utf8');
  const blockSize = 128;
  if (msg.length > blockSize - 11) throw new Error('短信登录签名过长');
  const block = new Uint8Array(blockSize);
  block[1] = 2;
  for (let i = 2; i < blockSize - msg.length - 2; i += 1) {
    let v = 0;
    while (v === 0) v = crypto.getRandomValues(new Uint8Array(1))[0];
    block[i] = v;
  }
  block[blockSize - msg.length - 1] = 0;
  block.set(msg, blockSize - msg.length);
  return toB64(bigIntToBytes(modPow(bytesToBigInt(block), RSA_E, RSA_N), blockSize));
}

async function postForm(endpoint, fields) {
  const res = await fetch(`${HOST}${endpoint}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      'user-agent': 'Mozilla/5.0 BSGameSDK',
    },
    body: new URLSearchParams(fields).toString(),
  });
  const text = await res.text();
  if (res.status < 200 || res.status >= 300) {
    throw new Error(`B站登录服务不可用：HTTP ${res.status} ${text.slice(0, 120)}`);
  }
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`B站登录服务返回了非 JSON：${text.slice(0, 120)}`);
  }
  if (Number(data.code) !== 0) {
    throw new Error(String(data.server_message || data.message || `B站登录请求失败：${data.code}`));
  }
  return data;
}

/** 发验证码，返回后续要用的挑战信息。countryCode 非 86 时只校验纯数字长度 */
export async function sendSmsCode(phone, { countryCode = '86' } = {}) {
  const p = String(phone).replace(/\D/g, '');
  if (countryCode === '86' && !/^1\d{10}$/.test(p)) throw new Error('请输入有效的 11 位手机号');
  if (countryCode !== '86' && !/^\d{6,15}$/.test(p)) throw new Error('手机号格式不对');
  const base = commonFields({ countryCode });
  const fields = {
    ...base,
    otp_type: 'login',
    otp_channel_no: p,
    otp_channel_category: 'tel',
    timestamp: String(Date.now()),
  };
  const payload = await postForm('/api/external/otp/send/v3', { ...fields, sign: signForm(fields) });
  const captchaKey = String(payload.captcha_key || '');
  if (!captchaKey) throw new Error('B站没有返回验证码会话，请重新发送');
  return { phone: p, captchaKey, expiresAt: Date.now() + 5 * 60_000, commonFields: base };
}

/** 用验证码换 (uid, access_key) */
export async function loginWithOtp(challenge, otp) {
  if (!challenge?.captchaKey || challenge.expiresAt <= Date.now()) {
    throw new Error('验证码会话已过期，请重新发送验证码');
  }
  if (!/^\d{6}$/.test(String(otp))) throw new Error('请输入 6 位短信验证码');
  const fields = {
    ...challenge.commonFields,
    captcha_key: challenge.captchaKey,
    mobile: challenge.phone,
    otp: String(otp),
    timestamp: String(Date.now()),
  };
  const sign = signForm(fields);
  const payload = await postForm('/api/external/login/otp/v3', {
    ...fields,
    sign,
    feign_sign: feignSign(sign),
  });
  const uid = String(payload.uid || '');
  const accessKey = String(payload.access_key || '');
  if (!uid || !accessKey) throw new Error('B站登录成功但没有返回 access_key');
  return { uid, accessKey };
}
