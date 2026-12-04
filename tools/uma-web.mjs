#!/usr/bin/env node
/* 搭档 ID → 马娘数据 的本地服务（网页 + QQ 工具共用一套接口）
 *
 * 启动：node tools/uma-web.mjs
 * 打开：http://127.0.0.1:8799
 *
 * 为什么必须有这个服务：
 *   浏览器不能直接调 Cygames 的接口（跨域 + 要游戏登录态 + msgpack 加密）。
 *   所以「按搭档 ID 取马」只能在本地跑，页面本身是纯静态的。
 *
 * 接口：
 *   GET  /                 页面
 *   GET  /api/health       会话是否还活着（QQ 工具启动前自检用）
 *   POST /api/resolve      { codes: ["000000000", ...] } → 每匹马的完整数据
 *   POST /api/sim          { courseId, weather, ... , umas: [...] } → 后端跑 N 场（QQ 工具用）
 *   GET  /api/courses      赛道表（Node 侧权威版，和前端一致）
 */
import http from 'node:http';
import fs from 'node:fs';
import zlib from 'node:zlib';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { toSimHorse } from './partner.mjs';
import { connect } from './_session.mjs';
import { runRaceOnce, listCourses } from '../dist/sim.mjs';
import { runOneReal, pickInstance, padField, horseKeyOf, serverFillsNpc, canNpcFill, npcFillCourseIds, setNpcProbe, customRoomOptions, practiceFillCount, practiceFillCourseIds, g1RoomList, findG1Room, CUSTOM_ROOM_MAX } from './real-race.mjs';
import qrcode from 'qrcode-generator';
import { requestQr, pollQr, loginByCookie, isLoggedIn, readAccount, logout } from './bili-login.mjs';
import { DATA_DIR } from './paths.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.UMA_WEB_PORT || 8799);
const HOST = process.env.UMA_WEB_HOST || '0.0.0.0';
// 打包版（发给别人）会设 UMA_REQUIRE_LOGIN=1：没登录就先去扫码，否则页面拿不到马的数据白跑
const REQUIRE_LOGIN = process.env.UMA_REQUIRE_LOGIN === '1';
const CACHE_FILE = path.join(ROOT, 'out', 'partner-cache.json');
const CACHE_TTL = 6 * 3600 * 1000; // 6 小时：搭档码会过期，但也别每次都去敲服务器

const log = (...a) => console.log(new Date().toTimeString().slice(0, 8), ...a);

/* 技能 ID → 名字（race_scenario 的激活事件里只有 ID） */
const SKILL_NAMES = (() => {
  try {
    return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'skillnames.json'), 'utf8'));
  } catch {
    return {};
  }
})();
const skillName = (id) => (SKILL_NAMES[String(id)] || [])[0] || `技能 ${id}`;

/* ── NPC 补位实测台账 ────────────────────────────────────────────────
   房型的 npc 号只是"阵容编号"，同族里有的补有的不补（1007 补、1008 不补），
   所以不能只靠号段猜：跑的时候实测一次，把结果记下来（7 天有效），下次选房就避开。
   为什么要 TTL：游戏更新可能改变行为，永久黑名单会越用越错。 */
const NPC_PROBE_FILE = path.join(ROOT, 'data', 'npcfill-probe.json');
const NPC_PROBE_TTL = 7 * 24 * 3600 * 1000;
const npcGood = new Map();
const npcBad = new Map();
try {
  const j = JSON.parse(fs.readFileSync(NPC_PROBE_FILE, 'utf8'));
  const now = Date.now();
  for (const [k, v] of Object.entries(j.good || {})) if (now - Number(v) < NPC_PROBE_TTL) npcGood.set(Number(k), Number(v));
  for (const [k, v] of Object.entries(j.bad || {})) if (now - Number(v) < NPC_PROBE_TTL) npcBad.set(Number(k), Number(v));
  setNpcProbe({ good: [...npcGood.keys()], bad: [...npcBad.keys()] });
} catch {
  /* 第一次跑，没有台账 */
}

function noteNpcProbe(instance, npcCount) {
  const n = Number(instance);
  if (!n) return;
  const now = Date.now();
  if (npcCount > 0) {
    npcBad.delete(n);
    npcGood.set(n, now);
  } else {
    npcGood.delete(n);
    npcBad.set(n, now);
  }
  setNpcProbe({ good: [...npcGood.keys()], bad: [...npcBad.keys()] });
  try {
    fs.writeFileSync(
      NPC_PROBE_FILE,
      JSON.stringify({ good: Object.fromEntries(npcGood), bad: Object.fromEntries(npcBad) }),
    );
  } catch {
    /* 写不进去不影响跑 */
  }
}

/* ---------- 马数据缓存 ---------- */

let cache = {};
try {
  cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')) || {};
} catch { /* 首次运行没有缓存文件，正常 */ }

let cacheDirty = false;
function saveCache() {
  if (!cacheDirty) return;
  try {
    fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
    fs.writeFileSync(CACHE_FILE, JSON.stringify(cache), 'utf8');
    cacheDirty = false;
  } catch (e) {
    log('缓存写盘失败', e.message);
  }
}
setInterval(saveCache, 30_000).unref?.();

/* 缓存只用来省一次请求，不是存档：放满 7 天或超过 300 条就淘汰最旧的 */
const CACHE_KEEP_MS = 7 * 24 * 3600 * 1000;
const CACHE_MAX = 300;
function pruneCache() {
  const now = Date.now();
  let removed = 0;
  for (const [k, v] of Object.entries(cache)) {
    if (!v || now - (v.at || 0) > CACHE_KEEP_MS) {
      delete cache[k];
      removed++;
    }
  }
  const keys = Object.keys(cache);
  if (keys.length > CACHE_MAX) {
    keys
      .sort((a, b) => (cache[a].at || 0) - (cache[b].at || 0))
      .slice(0, keys.length - CACHE_MAX)
      .forEach((k) => {
        delete cache[k];
        removed++;
      });
  }
  if (removed) {
    cacheDirty = true;
    log(`缓存清掉 ${removed} 条，剩 ${Object.keys(cache).length}`);
  }
}
pruneCache();
setInterval(pruneCache, 30 * 60 * 1000).unref?.();

/* ---------- 访问统计 ----------
 * 只认真外网来的人：本机、QQ 工具、cloudflared 回源（源地址都是 127.0.0.1）都不计。
 * 外部请求带 CF-Connecting-IP / X-Forwarded-For，从中取 IP 做 sha1 前 12 位，不落原始 IP。
 */
const STATS_FILE = path.join(ROOT, 'data', 'stats.json');
let stats = { since: Date.now(), pv: 0, uv: {}, runs: 0, codes: 0, byDay: {} };
try {
  const s = JSON.parse(fs.readFileSync(STATS_FILE, 'utf8'));
  if (s && typeof s === 'object') stats = { ...stats, ...s };
} catch { /* 首次运行没有统计文件 */ }

let statsDirty = false;
function saveStats() {
  if (!statsDirty) return;
  try {
    fs.mkdirSync(path.dirname(STATS_FILE), { recursive: true });
    fs.writeFileSync(STATS_FILE, JSON.stringify(stats), 'utf8');
    statsDirty = false;
  } catch (e) {
    log('统计写盘失败', e.message);
  }
}
setInterval(saveStats, 30_000).unref?.();

function clientIp(req) {
  const cf = req.headers['cf-connecting-ip'];
  if (cf) return String(cf).split(',')[0].trim();
  const xf = req.headers['x-forwarded-for'];
  if (xf) return String(xf).split(',')[0].trim();
  return req.socket?.remoteAddress || '';
}
const isLocalIp = (ip) =>
  !ip || ip === '127.0.0.1' || ip === '::1' || ip.startsWith('::ffff:127.') || ip === 'localhost';

/* 是否从公网隧道进来的访客。
 * 光看 remoteAddress 不行：cloudflared 回源也是 127.0.0.1。区别在于隧道请求带
 * CF-Connecting-IP / X-Forwarded-For，clientIp() 会优先取它，所以拿到的就是真实外部 IP。
 * 内部管理接口（统计/在线/二维码）一律只给本机，外网来的一律 404。
 */
const fromOutside = (req) => !isLocalIp(clientIp(req));

function dayKey(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/* ---------- 访问日志（排障用） ----------
 * 只记「谁、用什么、请求了哪个路径」，不记 body。心跳/进度轮询跳过，否则一秒一条刷屏。
 * IP 处理：内网地址原样记（方便认出是哪台机器），公网只记 sha1 前 12 位（和 stats 的 uv key 对齐）。
 */
const ACCESS_LOG = path.join(ROOT, 'logs', 'access.log');
const ACCESS_SKIP = new Set(['/api/ping', '/api/online', '/api/real-race/progress']);
let accessStream = null;
function accessLog(req, pathname) {
  if (ACCESS_SKIP.has(pathname)) return;
  try {
    if (!accessStream) {
      fs.mkdirSync(path.dirname(ACCESS_LOG), { recursive: true });
      accessStream = fs.createWriteStream(ACCESS_LOG, { flags: 'a' });
    }
    const ip = clientIp(req);
    const tag = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip)
      ? ip
      : crypto.createHash('sha1').update(ip).digest('hex').slice(0, 12);
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    const ts = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
    const ua = String(req.headers['user-agent'] || '-').slice(0, 50);
    accessStream.write(`${ts} ${tag} ${req.method} ${pathname} ${ua}\n`);
  } catch {}
}

/** path 命中要统计的规则才计数；返回是否是外部访问 */
function touch(req, pathname) {
  const ip = clientIp(req);
  if (isLocalIp(ip)) return false;
  const now = Date.now();
  const day = dayKey();
  const d = (stats.byDay[day] ||= { pv: 0, uv: 0, runs: 0, codes: 0 });

  if (pathname === '/' || pathname === '/index.html') {
    stats.pv++;
    d.pv++;
  }
  const hash = crypto.createHash('sha1').update(ip).digest('hex').slice(0, 12);
  const known = stats.uv[hash];
  if (!known) {
    stats.uv[hash] = { first: now, last: now, pv: 0, ua: String(req.headers['user-agent'] || '').slice(0, 60) };
    d.uv++;
  }
  const u = stats.uv[hash];
  u.last = now;
  u.pv++;
  statsDirty = true;
  return true;
}

function countRun(codes, req) {
  stats.runs++;
  stats.codes += codes;
  const d = (stats.byDay[dayKey()] ||= { pv: 0, uv: 0, runs: 0, codes: 0 });
  d.runs++;
  d.codes += codes;
  // 按访客记一份：光有总次数答不了"几个人跑过"
  const ip = req ? clientIp(req) : '';
  if (ip && !isLocalIp(ip)) {
    const hash = crypto.createHash('sha1').update(ip).digest('hex').slice(0, 12);
    const u = (stats.uv[hash] ||= { first: Date.now(), last: Date.now(), pv: 0, ua: '' });
    u.runs = (u.runs || 0) + 1;
    u.codes = (u.codes || 0) + codes;
    u.lastRun = Date.now();
  }
  statsDirty = true;
}

function statsSummary() {
  const now = Date.now();
  const uv = Object.keys(stats.uv);
  const dayAgo = now - 24 * 3600 * 1000;
  return {
    since: stats.since,
    pv: stats.pv,
    uv: uv.length,
    uv24h: uv.filter((k) => stats.uv[k].last > dayAgo).length,
    new24h: uv.filter((k) => stats.uv[k].first > dayAgo).length,
    runs: stats.runs,
    codes: stats.codes,
    // 真正跑过的人（按访客去重），而不是页面打开数
    runners: uv.filter((k) => (stats.uv[k].runs || 0) > 0).length,
    topRunners: uv
      .filter((k) => (stats.uv[k].runs || 0) > 0)
      .map((k) => ({
        ua: String(stats.uv[k].ua || '').slice(0, 50),
        runs: stats.uv[k].runs,
        codes: stats.uv[k].codes || 0,
        firstRun: stats.uv[k].firstRun || stats.uv[k].first,
        lastRun: stats.uv[k].lastRun || stats.uv[k].last,
      }))
      .sort((a, b) => b.runs - a.runs),
    last: uv.reduce((a, k) => Math.max(a, stats.uv[k].last), 0),
    byDay: stats.byDay,
  };
}

/* ---------- 在线（页面心跳） ----------
 * 静态页面加载完就再没请求了，光看日志分不出"打开了就走"和"还开着"。
 * 前端每 25 秒 ping 一次，70 秒没动静算下线（容忍丢两次）。
 */
const ONLINE_TTL = 70_000;
const presence = new Map(); // sid -> { ip, ua, first, last, n }

function presenceList() {
  const now = Date.now();
  for (const [k, v] of presence) if (now - v.last > ONLINE_TTL) presence.delete(k);
  return [...presence.entries()]
    .map(([sid, v]) => ({ sid, ...v, idle: Math.round((now - v.last) / 1000) }))
    .sort((a, b) => a.first - b.first);
}

/* ---------- 游戏会话（单例） ----------
 * UmaClient 自带串行锁（每个响应都会推进 SID，并发会互撞），
 * 所以这里只要保证全局只有一个 client 即可。
 */
let client = null;
let connecting = null;

async function getClient(force = false) {
  if (force) client = null;
  if (client) return client;
  if (!connecting) {
    connecting = connect({ log: (m) => log('[session]', m) })
      .then((c) => {
        client = c;
        log(`会话就绪 viewer_id=${c.viewerId}`);
        return c;
      })
      .finally(() => { connecting = null; });
  }
  return connecting;
}

/** 调游戏接口；会话失效时重建一次再试。 */
async function gameCall(endpoint, args, retried = false) {
  const c = await getClient();
  try {
    return await c.call(endpoint, args);
  } catch (e) {
    const msg = String(e?.message || e);
    // 218 = 会话/凭据对不上（2026-11-20 维护后服务器新增的表现：SID 过期不再回 201，改回 218）
    const dead = /状态未确认|重新登录|access_key 已失效|错误码 (201|217|218|1056|1053)|200007|200000/.test(msg);
    if (dead && !retried) {
      log(`会话失效（${msg.slice(0, 40)}），重建`);
      await getClient(true);
      return gameCall(endpoint, args, true);
    }
    throw e;
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- 搭档 ID → 马 ---------- */

/**
 * 9 位搭档 ID 的正式解析接口。
 * register_time 是协议必填字段，但服务端只校验 partner_id —— 传空串就行。
 * 少传这个字段时服务端会当成参数错误回 102，2026-11-17 在这上面绕过一大圈。
 */
async function fetchByCode(code) {
  const id = Number(String(code).replace(/\D/g, ''));
  if (!Number.isFinite(id) || id <= 0) throw new Error('搭档 ID 必须是数字');

  const hit = cache[String(id)];
  if (hit && Date.now() - hit.at < CACHE_TTL) return { info: hit.info, cached: true };

  const r = await gameCall('practice_race/get_partner_info', { partner_id: id, register_time: '' });
  const d = r.data || {};
  const pi = d.practice_partner_info;
  if (!pi) return { info: null, cached: false };
  const own = d.practice_partner_owner_info || {};
  pi.__ownerName = own.owner_name || '';
  pi.__ownerViewerId = own.owner_viewer_id;
  cache[String(id)] = { at: Date.now(), info: pi };
  cacheDirty = true;
  return { info: pi, cached: false };
}

/** 前端要展示的东西：原样字段 + 模拟器口径的换算结果 */
function shape(pi, code) {
  const stats = {
    spd: Number(pi.speed || 0),
    sta: Number(pi.stamina || 0),
    pow: Number(pi.power || 0),
    gut: Number(pi.guts || 0),
    wis: Number(pi.wiz ?? pi.wisdom ?? 0),
  };
  const APT = { 1: 'G', 2: 'F', 3: 'E', 4: 'D', 5: 'C', 6: 'B', 7: 'A', 8: 'S' };
  const apt = (v) => APT[Number(v)] || 'A';
  const rawSkills = Array.isArray(pi.skill_array) ? pi.skill_array : [];
  return {
    code: String(code),
    name: null, // 由前端用名字表补（前端有全量 umas.json）
    owner: pi.__ownerName || '',
    cardId: Number(pi.card_id || 0),
    charaId: Number(pi.chara_id || 0),
    stats,
    rankScore: Number(pi.rank_score || 0),
    rank: pi.rank ?? null,
    runningStyle: Number(pi.running_style || 2),
    proper: {
      distance: {
        short: apt(pi.proper_distance_short),
        mile: apt(pi.proper_distance_mile),
        middle: apt(pi.proper_distance_middle),
        long: apt(pi.proper_distance_long),
      },
      surface: { turf: apt(pi.proper_ground_turf), dirt: apt(pi.proper_ground_dirt) },
      style: {
        nige: apt(pi.proper_running_style_nige),
        senko: apt(pi.proper_running_style_senko),
        sashi: apt(pi.proper_running_style_sashi),
        oikomi: apt(pi.proper_running_style_oikomi),
      },
    },
    skills: rawSkills.map((s) => String(s?.skill_id ?? s)),
  };
}

/* ---------- 仿真（后端版，QQ 工具用） ---------- */

function runSim(cfg) {
  const races = Math.max(1, Math.min(1000, Number(cfg.races) || 100));
  const umas = cfg.umas || [];
  if (!umas.length) throw new Error('没有参赛马');

  const acc = umas.map(() => ({
    wins: 0, top3: 0, rankSum: 0, rankHist: {}, timeSum: 0, bestTime: 1e9,
    hpEmpty: 0, hpLeft: 0, spurtSum: 0, topSum: 0,
  }));
  const t0 = Date.now();

  for (let s = 0; s < races; s += 1) {
    const r = runRaceOnce(
      {
        courseId: Number(cfg.courseId),
        ground: cfg.ground || 'good',
        weather: cfg.weather || 'sunny',
        season: cfg.season || 'spring',
        mood: cfg.mood === undefined ? 2 : Number(cfg.mood),
        samples: 1,
        laneLoss: !!cfg.laneLoss,
        umas,
      },
      (s * 2654435761 + 17) >>> 0,
    );
    for (let i = 0; i < umas.length; i += 1) {
      const a = acc[i];
      const rank = r.ranks[i];
      if (rank === 1) a.wins += 1;
      if (rank <= 3) a.top3 += 1;
      a.rankSum += rank;
      a.rankHist[rank] = (a.rankHist[rank] || 0) + 1;
      a.timeSum += r.times[i];
      if (r.times[i] < a.bestTime) a.bestTime = r.times[i];
      if (r.detail[i].hpEmpty) a.hpEmpty += 1;
      a.hpLeft += r.detail[i].hpLeft;
      a.spurtSum += r.detail[i].spurtAvg;
      a.topSum += r.detail[i].top;
    }
  }

  return {
    distance: listCourses().find((c) => c.id === Number(cfg.courseId))?.distance || 0,
    races,
    elapsedMs: Date.now() - t0,
    field: umas.map((u, i) => {
      const a = acc[i];
      return {
        idx: i,
        name: u.name,
        winRate: +(a.wins / races * 100).toFixed(1),
        top3Rate: +(a.top3 / races * 100).toFixed(1),
        avgRank: +(a.rankSum / races).toFixed(2),
        bestTime: +a.bestTime.toFixed(3),
        avgTime: +(a.timeSum / races).toFixed(3),
        avgHpLeft: Math.round(a.hpLeft / races),
        avgSpurt: +(a.spurtSum / races).toFixed(2),
        avgTop: +(a.topSum / races).toFixed(2),
        rankHist: a.rankHist,
      };
    }).sort((x, y) => y.winRate - x.winRate),
  };
}

/* ---------- 赛道模糊匹配 ---------- */
/* 用户在 QQ 里会说「东京 2400 草地」「中山 2500」「泥地 1200」—— 得能听懂。
   规则：5 位数字当赛道 id；3~4 位数字当距离；场地名做子串匹配；草/泥定场地。
   多解时按 内道 > 外道、右 > 左 取第一条，并把候选数带回去让人知道。 */

let TRACK_NAMES = null;
function trackNames() {
  if (!TRACK_NAMES) {
    try {
      TRACK_NAMES = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'tracknames.json'), 'utf8'));
    } catch {
      TRACK_NAMES = {};
    }
  }
  return TRACK_NAMES;
}

const cnOfTrack = (trackId) => {
  const tn = trackNames()[String(trackId)] || [];
  return tn[2] || tn[1] || '';
};

/* 常见赛事 → 场地条件。国服沿用 JRA 赛程，这些映射和现实一致。
   注意：只是把赛事名翻译成「场地 + 距离」，最终仍然走同一套赛道匹配，
   匹配不到就报错 —— 绝不"取第一条"糊过去（那会给出完全无关的赛道）。 */
const RACE_ALIAS = {
  有马纪念: '中山 2500', 有馬記念: '中山 2500',
  日本杯: '东京 2400', ジャパンカップ: '东京 2400',
  日本达比: '东京 2400', 东京优骏: '东京 2400', ダービー: '东京 2400',
  皋月赏: '中山 2000', 皐月賞: '中山 2000',
  菊花赏: '京都 3000', 菊花賞: '京都 3000',
  天皇赏春: '阪神 3200', 天皇賞春: '阪神 3200',
  天皇赏秋: '东京 2000', 天皇賞秋: '东京 2000',
  秋华赏: '京都 2000', 秋華賞: '京都 2000',
  樱花赏: '阪神 1600', 桜花賞: '阪神 1600',
  橡树大赛: '东京 2400', オークス: '东京 2400',
  大阪杯: '阪神 2000',
  宝冢纪念: '阪神 2200', 宝塚記念: '阪神 2200',
  伊丽莎白女王杯: '京都 2200', エリザベス女王杯: '京都 2200',
  短途锦标: '中山 1200', スプリンターズS: '中山 1200',
  英里冠军赛: '阪神 1600', マイルCS: '阪神 1600',
  高松宫纪念: '中京 1200', 高松宮記念: '中京 1200',
  希望锦标: '中山 2000', ホープフルS: '中山 2000',
  朝日杯: '阪神 1600',
  安田纪念: '东京 1600', 安田記念: '东京 1600',
  维多利亚英里: '东京 1600', ヴィクトリアM: '东京 1600',
  函馆纪念: '函馆 2000', 函館記念: '函馆 2000',
};

function findCourse(q) {
  const courses = listCourses();
  let s = String(q ?? '').trim();
  if (!s) {
    const c = courses.find((x) => x.id === 10906) || courses[0];
    return { course: c, candidates: [c], matched: '默认 东京 2200m 草地' };
  }

  // 5 位纯数字 → 直接当赛道 id
  if (/^\d{5}$/.test(s)) {
    const c = courses.find((x) => x.id === Number(s));
    if (c) return { course: c, candidates: [c], matched: `${cnOfTrack(c.track)} ${c.distance}m` };
  }

  // 赛事名 → 场地 + 距离
  for (const [k, v] of Object.entries(RACE_ALIAS)) {
    if (s.includes(k)) {
      s = `${s} ${v}`;
      break;
    }
  }

  const distM = s.match(/(\d{3,4})/);
  const wantDist = distM ? Number(distM[1]) : null;
  const wantDirt = /泥|ダート|dirt/i.test(s);
  const wantTurf = /草|芝|turf/i.test(s);

  // 场地名：遍历所有赛场名，看查询里有没有出现（去掉「赛场」后缀再比）
  const allTracks = [...new Set(courses.map((c) => c.track))];
  const hitTracks = allTracks.filter((t) => {
    const tn = trackNames()[String(t)] || [];
    return tn.some((n) => {
      if (!n) return false;
      const short = String(n).replace(/赛场$|競馬場$|Racecourse$/i, '');
      return short.length >= 2
        && (s.includes(short) || s.includes(n) || s.toLowerCase().includes(String(n).toLowerCase()));
    });
  });

  // 什么线索都没有 → 报错，不要瞎猜一条。静默取第一条 = 给出完全无关的赛道。
  if (!hitTracks.length && !wantDist) {
    const tracks = [...new Set(courses.map((c) => cnOfTrack(c.track)))].filter(Boolean).join('、');
    throw new Error(
      `没看懂「${s}」是哪条赛道。可以说「东京 2400 草地」「中山 2500 泥地」「阪神 2000」，`
      + `也可以说赛事名（有马纪念、日本杯、大阪杯…）。赛场有：${tracks}`,
    );
  }

  let list = courses;
  if (hitTracks.length) list = list.filter((c) => hitTracks.includes(c.track));
  if (wantDirt) list = list.filter((c) => c.surface === 2);
  else if (wantTurf) list = list.filter((c) => c.surface === 1);
  if (wantDist) {
    const exact = list.filter((c) => c.distance === wantDist);
    // 用户说的距离未必有精确赛道（比如 2000 有，2050 没有），差 50 米以内也认
    list = exact.length ? exact : list.filter((c) => Math.abs(c.distance - wantDist) <= 50);
  }
  /* 内道优先；没指定草地/泥地时草地优先（同名距离里草地才是主流赛道，
     比如「中山 2500」是有马纪念的草地，不是泥地那条），最后右回优先 */
  list = [...list].sort((a, b) => {
    const surf = wantDirt ? 0 : a.surface - b.surface;
    return surf || (a.course - b.course) || (a.turn - b.turn) || (a.id - b.id);
  });

  if (!list.length) {
    let near = courses.filter((c) => !wantDist || Math.abs(c.distance - wantDist) <= 200);
    if (!near.length) near = courses.slice(0, 6);
    throw new Error(
      `没找到「${s}」这条赛道。相近的有：`
      + near.slice(0, 6).map((c) => `${cnOfTrack(c.track)} ${c.distance}m${c.surface === 2 ? '泥' : '草'}`).join(' / '),
    );
  }
  return {
    course: list[0],
    candidates: list,
    matched: `${cnOfTrack(list[0].track)} ${list[0].distance}m ${list[0].surface === 2 ? '泥地' : '草地'}`,
  };
}

/* ---------- 搭档码 → 仿真马 ---------- */

const BAND = (meters) => {
  const d = Number(meters) || 2000;
  if (d <= 1400) return "short";
  if (d <= 1800) return "mile";
  if (d <= 2400) return "middle";
  return "long";
};
const STYLE_OF_RS = { 1: "NIGE", 2: "SENKOU", 3: "SASHI", 4: "OIKOMI", 5: "NIGE" };
const APT_KEY = { NIGE: "nige", SENKOU: "senko", SASHI: "sashi", OIKOMI: "oikomi" };

/** 服务端的 shape() → 内核吃的 UmaInput */
function toUmaInput(h, course, nameTable) {
  const strategy = STYLE_OF_RS[h.runningStyle] || "SENKOU";
  const band = BAND(course.distance);
  const surf = course.surface === 2 ? "dirt" : "turf";
  return {
    name: h.name || nameTable?.(h) || `搭档${h.code}`,
    speed: h.stats.spd,
    stamina: h.stats.sta,
    power: h.stats.pow,
    guts: h.stats.gut,
    wisdom: h.stats.wis,
    strategy,
    aptDistance: h.proper.distance[band] || "A",
    aptSurface: h.proper.surface[surf] || "A",
    aptStrategy: h.proper.style[APT_KEY[strategy]] || "A",
    skills: (h.skills || []).filter((id) => SKILL_IDS.has(id)),
  };
}

/* ---------- 技能可信度：哪些技能的发动条件依赖「别的马」 ----------
 *
 * 内核（umalator 系）是**单马**模型。凡是「名次 / 附近有几匹 / 被挡住多久 /
 * 超车 / 跟车」这类条件，在 vendor/ActivationConditions.ts 里统一是
 * `noopErlangRandom(3, 2.0)` —— 名字里的 noop 就是「不看真实状态」，
 * 按一个 Erlang 分布随机挑个位置发动。
 *
 * 也就是说这类技能每次跑在哪儿开，纯掷骰子。结果里必须标出来，
 * 否则「胜率」会看着像真跑出来的。
 */
const DEPEND_ON_OTHERS =
  /order_rate|near_count|is_surrounded|near_lane_time|blocked_|is_overtake|temptation|compete_fight|bashin_diff|distance_diff_top|change_order|same_skill_horse_count|is_move_lane/;

let _skillCtx = null;
function skillCtx() {
  if (_skillCtx) return _skillCtx;
  const rd = (p) => {
    try {
      return JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
    } catch {
      return {};
    }
  };
  _skillCtx = { data: rd('vendor/data/skill_data.json'), names: rd('vendor/data/skillnames.json') };
  return _skillCtx;
}

/** 返回这匹马身上「发动位置靠掷骰子」的技能 */
function shakySkills(ids) {
  const { data, names } = skillCtx();
  const out = [];
  for (const sid of ids || []) {
    const d = data[String(sid)];
    if (!d) continue;
    const alt = (d.alternatives || [])[0] || {};
    const cond = `${alt.precondition || ''}&${alt.condition || ''}`;
    if (!DEPEND_ON_OTHERS.test(cond)) continue;
    const n = names[String(sid)];
    out.push({
      id: String(sid),
      name: Array.isArray(n) ? n[1] || n[0] : n?.name || String(sid),
      cond: cond.replace(/^&+/, '').slice(0, 90),
    });
  }
  return out;
}

let SKILL_IDS = null;
function skillIdSet() {
  if (SKILL_IDS) return SKILL_IDS;
  try {
    const names = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'skillnames.json'), 'utf8'));
    SKILL_IDS = new Set(Object.keys(names));
  } catch {
    SKILL_IDS = new Set();
  }
  return SKILL_IDS;
}

/** 搭档码 → 马名（服务端不查名字表，名字在这一层补） */
let UMA_TABLE = null;
function umaName(cardId, charaId) {
  if (!UMA_TABLE) {
    try {
      UMA_TABLE = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'umas.json'), 'utf8'));
    } catch {
      UMA_TABLE = {};
    }
  }
  const cid = String(cardId || 0);
  const ch = String(charaId || Math.floor(Number(cardId) / 100));
  const base = UMA_TABLE[ch] || UMA_TABLE[cid.slice(0, 4)];
  const nm = base?.name?.[0] || (cid !== '0' ? `卡${cid}` : '未知马娘');
  const of = String(base?.outfits?.[cid] || '').replace(/^\[|\]$/g, '');
  return of ? `${nm}[${of}]` : nm;
}

/* 中文条件 → 内核枚举。键的顺序有意义（「稍重」必须先于「重」匹配），别顺手排序。 */
const WEATHER_CN = { 晴: 'sunny', 阴: 'cloudy', 陰: 'cloudy', 雨: 'rainy', 雪: 'snowy' };
const SEASON_CN = { 春: 'spring', 夏: 'summer', 秋: 'autumn', 冬: 'winter' };
const GROUND_CN = { 不良: 'heavy', 稍重: 'yielding', 重: 'soft', 良: 'good' };

function pickEnum(v, table, dflt) {
  const s = String(v ?? '').trim();
  if (!s) return dflt;
  const low = s.toLowerCase();
  if (Object.values(table).includes(low)) return low;
  for (const [k, en] of Object.entries(table)) if (s.includes(k)) return en;
  if (/^(sunny|cloudy|rainy|snowy|spring|summer|autumn|winter|good|yielding|soft|heavy)$/.test(low)) return low;
  return dflt;
}

/** 一条龙：一批搭档码直接在指定赛道上跑 N 场（QQ 工具走这个） */
async function raceByCodes(b) {
  const codes = (Array.isArray(b.codes) ? b.codes : [b.codes])
    .map((x) => String(x ?? '').replace(/\D/g, ''))
    .filter(Boolean);
  if (!codes.length) throw new Error('没给搭档 ID');
  if (codes.length > 16) throw new Error('一次最多 16 匹');
  skillIdSet();

  const found = findCourse(b.course ?? b.courseId);
  const course = found.course;
  const courseId = course.id;

  const umas = [];
  const failed = [];
  for (const code of codes) {
    try {
      const { info } = await fetchByCode(code);
      if (!info) {
        failed.push({ code, error: '没有对应的马（码过期或输错）' });
        continue;
      }
      const h = shape(info, code);
      h.name = umaName(h.cardId, h.charaId);
      // 用户自己的马：第一个码
      umas.push({ ...toUmaInput(h, course, () => h.name), code, owner: h.owner, rankScore: h.rankScore });
    } catch (e) {
      failed.push({ code, error: String(e?.message || e).slice(0, 120) });
    }
    await sleep(350);
  }
  saveCache();

  if (!umas.length) {
    throw new Error(`一条都没读到：${failed.map((f) => `${f.code} ${f.error}`).join('；')}`);
  }

  const ground = pickEnum(b.ground, GROUND_CN, 'good');
  const weather = pickEnum(b.weather, WEATHER_CN, 'sunny');
  const season = pickEnum(b.season, SEASON_CN, 'spring');

  const r = runSim({
    courseId,
    ground,
    weather,
    season,
    mood: b.mood === undefined ? 2 : b.mood,
    races: b.races,
    laneLoss: b.laneLoss,
    umas: umas.map(({ code, owner, rankScore, ...u }) => u),
  });

  return {
    ok: true,
    course: {
      id: courseId,
      distance: course.distance,
      surface: course.surface,
      surfaceName: course.surface === 2 ? '泥地' : '草地',
      track: course.track,
      trackName: cnOfTrack(course.track),
      turn: course.turn,
      label: `${cnOfTrack(course.track)} ${course.surface === 2 ? '泥地' : '草地'} ${course.distance}m`,
    },
    courseNote: found.candidates.length > 1
      ? `「${b.course}」能对上 ${found.candidates.length} 条赛道，取了 ${found.matched}`
      : null,
    condition: { ground, weather, season, mood: b.mood === undefined ? 2 : Number(b.mood) },
    failed,
    ...r,
    field: r.field.map((f) => ({
      ...f,
      code: umas[f.idx]?.code,
      owner: umas[f.idx]?.owner,
      rankScore: umas[f.idx]?.rankScore,
      shakySkills: shakySkills(umas[f.idx]?.skills),
    })),
    modelNote: '单马内核：每匹马各自独立跑，按完赛时间排名。名次、堵车、被包围、跟车这几类条件无法真实判定，'
      + '带 shakySkills 的技能是随机挑位置发动的。胜率当「纸面实力」看，别当真实战绩。',
  };
}

/* ---------- 真实比赛：让游戏服务端自己跑（race_start + race_scenario） ---------- */
/* 练习房人数：最少 9 匹，房间最多坐 18 匹。
   人数是「这场跑几匹」，跟填了几个 ID 无关：填 6 个 ID 选 12 匹，剩下 6 个位置
   用自己号的马补齐（结果里标「补位」）。不要按 ID 个数决定人数。 */
const REAL_MIN = 9; // practice_race_entry_chara_num_min
const REAL_MAX_PEOPLE = 18;

/** 补位池：自己号里的马 + 已经登记过的练习搭档（use_type=2 可以直接进房）。
 *  ⚠️ 练习搭档列表里同一个人可能把同一匹马重复登记过几次（我们的库里有 3 条是同一匹），
 *  这些 ID 看着不同、其实是同一匹马，同时上场 race_start 会返 102。
 *  所以按「谁养的 / 他的第几匹」去重，同马娘最多 5 匹（第 6 匹 205）。 */
let _poolAt = 0;
let _pool = null;
async function fillerPool() {
  if (_pool && Date.now() - _poolAt < 60_000) return _pool;
  const load = await gameCall('load/index', {});
  const d = load.data || {};
  const me = Number(d.user_info?.viewer_id);
  const mk = (h, kind) => ({
    viewer_id: kind === 'mine' ? me : Number(h.viewer_id) || me,
    trained_chara_id: h.trained_chara_id,
    ownerViewerId: kind === 'mine' ? me : Number(h.owner_viewer_id) || null,
    ownerTrainedCharaId: kind === 'mine' ? Number(h.trained_chara_id) : Number(h.owner_trained_chara_id) || null,
    running_style: Number(h.running_style) || 2,
    isPartner: false,
    useType: kind === 'mine' ? 0 : Number(h.use_type) || 2,
    code: null,
    name: umaName(h.card_id, h.chara_id),
    owner: kind === 'mine' ? '自己' : '',
    rankScore: Number(h.rank_score || 0),
    cardId: Number(h.card_id || 0),
    stats: {
      spd: Number(h.speed || 0),
      sta: Number(h.stamina || 0),
      pow: Number(h.power || 0),
      gut: Number(h.guts || 0),
      wis: Number(h.wiz ?? h.wisdom ?? 0),
    },
  });
  // 先拿弱的补：补位马不该抢被测马的镜头
  const mine = (d.trained_chara || []).map((h) => mk(h, 'mine')).sort((a, b) => a.rankScore - b.rankScore);
  const regsAll = (d.practice_partner_chara_array || []).map((h) => mk(h, 'reg')).sort((a, b) => a.rankScore - b.rankScore);
  const seen = new Set();
  const regs = [];
  for (const r of regsAll) {
    const k = horseKeyOf(r);
    if (seen.has(k)) continue;   // 同一匹马重复登记，只留一条
    seen.add(k);
    regs.push(r);
  }
  _pool = [...mine, ...regs];
  _poolAt = Date.now();
  return _pool;
}

/** 兜底补位：自己号的马凑不满一场时，拿以前查过的搭档码顶上
 *  （和人填 ID 进房走同一条路 use_type=1，真人马、真人成绩） */
async function codeFillerPool(need, taken) {
  if (need <= 0) return [];
  let raw = {};
  try {
    raw = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
  } catch {
    return [];
  }
  const list = Object.entries(raw)
    .map(([code, v]) => ({ code, rank: Number(v?.info?.rank_score || 0) }))
    .filter((x) => !taken.has(x.code))
    .sort((a, b) => a.rank - b.rank);

  const out = [];
  for (const x of list) {
    if (out.length >= need) break;
    try {
      const { info } = await fetchByCode(x.code);
      if (!info) continue;
      const h = shape(info, x.code);
      out.push({
        viewer_id: info.viewer_id,
        trained_chara_id: info.trained_chara_id,
        running_style: Number(info.running_style) || 2,
        isPartner: false,
        useType: 1,
        code: null,
        name: umaName(h.cardId, h.charaId),
        owner: '',
        rankScore: h.rankScore,
        cardId: h.cardId,
        stats: h.stats,
      });
    } catch { /* 码失效就跳过 */ }
    await sleep(280);
  }
  return out;
}

/* 游戏枚举（race_start 要数字，不是字符串） */
const SEASON_NUM = { 春: 1, 夏: 2, 秋: 3, 冬: 4, spring: 1, summer: 2, autumn: 3, winter: 4 };
const WEATHER_NUM = { 晴: 1, 阴: 2, 陰: 2, 雨: 3, 雪: 4, sunny: 1, cloudy: 2, rainy: 3, snowy: 4 };
const GROUND_NUM = { 良: 1, 稍重: 2, 重: 3, 不良: 4, good: 1, yielding: 2, soft: 3, heavy: 4 };

function pickNum(v, table, dflt) {
  if (v === undefined || v === null || v === '') return dflt;
  if (typeof v === 'number') return v;
  const s = String(v).trim();
  if (table[s] !== undefined) return table[s];
  const low = s.toLowerCase();
  if (table[low] !== undefined) return table[low];
  const hit = Object.keys(table).find((k) => s.includes(k));
  return hit ? table[hit] : dflt;
}

const REAL_MAX_RACES = 1000; // 真跑每场约 1.2 秒：1000 场 ≈ 20 分钟（串行队列，会占住账号）
const REPLAY_MAX_RACES = 10; // 一次最多留几场回放（一场 ≈ 60KB，10 场也才 600KB）

/* ctrl（可选）：{ stop, paused, pausedAt, stopMode, stopped }
   暂停 / 结束都只在「两场之间」生效——正在跑的那一场不打断，
   否则服务端会把这场按失败回收，等于白跑一次还多占一次接口。 */
async function realRaceByCodes(b, onProgress, ctrl) {
  const codes = (Array.isArray(b.codes) ? b.codes : [b.codes])
    .map((x) => String(x ?? '').replace(/\D/g, ''))
    .filter(Boolean);
  if (!codes.length) throw new Error('一个搭档 ID 都没填');
  if (codes.length > REAL_MAX_PEOPLE) throw new Error(`一次最多 ${REAL_MAX_PEOPLE} 个搭档 ID`);

  /* 用户指定的跑法（前端「改跑法」按钮）。race_start 的 entry_chara_array[].running_style
     本来就由我们发，所以这里只是把用户选的值填进去；服务端认不认由结果里
     styleRequested vs styleActual 对照，前端会提示。 */
  const STYLE_NUM = {
    nige: 1, senkou: 2, sashi: 3, oikomi: 4,
    领跑: 1, 跟前: 2, 居中: 3, 后追: 4, 逃: 1, 先行: 2, 差: 3, 追: 4,
  };
  const styleWant = new Map();
  {
    const add = (code, v) => {
      const key = String(code ?? '').replace(/\D/g, '');
      if (!key) return;
      const n = typeof v === 'number' ? v : STYLE_NUM[String(v ?? '').trim().toLowerCase()];
      if (n >= 1 && n <= 4) styleWant.set(key, n);
    };
    const src = b.styles;
    if (Array.isArray(src)) {
      for (const x of src) if (x) add(x.code, x.style ?? x.strategy);
    } else if (src && typeof src === 'object') {
      for (const [code, v] of Object.entries(src)) add(code, v);
    }
  }

  // 人数：用户选的赛道人数，不是填了几个 ID
  const people = Math.max(REAL_MIN, Math.min(REAL_MAX_PEOPLE, Number(b.people) || codes.length));
  const used = codes.slice(0, people);
  const skipped = codes.slice(people);

  const found = findCourse(b.course ?? b.courseId);
  const course = found.course;
  const courseId = course.id;

  // 人数不够时让服务器把空位补成 NPC（只有当房型是「会补位」的那一族才生效）
  const npcFill = !!b.npcFill;
  // 房型是偏好，补位仍要求房间实际赛道与所选赛道完全一致。
  const roomPrefer = ['g1', 'custom'].includes(String(b.roomPrefer)) ? String(b.roomPrefer) : 'g1';
  // 下拉里点名了一间G1 房（instanceId）→ 就用它，不再让服务端自己挑
  const forced = Number(b.instanceId) || 0;
  if (npcFill && !forced && !canNpcFill(courseId, people, { roomPrefer })) {
    throw new Error(
      `「${found.matched}」没有 ${people} 人的服务器 NPC 补位房。请减少人数，或取消服务器补 NPC。`,
    );
  }
  let inst;
  if (forced) {
    const room = findG1Room(forced);
    if (!room) throw new Error(`房间 ${forced} 不在可用清单里，刷新页面重选一次`);
    if (room.courseId !== courseId) {
      throw new Error(`房间 ${forced} 是「${room.distance}m ${room.surface === 2 ? '泥地' : '草地'}」，和所选赛道对不上`);
    }
    if (people > CUSTOM_ROOM_MAX) throw new Error(`${people} 人场进不了G1 房（一房上限 ${CUSTOM_ROOM_MAX} 人），改选普通赛道`);
    inst = {
      instance: room.instance,
      npc: 0,
      entry: CUSTOM_ROOM_MAX,
      custom: true,
      customName: room.name,
      roomKind: 'g1',
      customTrack: room.track,
      customCourseId: room.courseId,
      customTrackHit: true,   // 房间的赛场就是 room.courseId 这条赛道
    };
  } else {
    inst = pickInstance(courseId, people, { npcFill, roomPrefer });
  }
  if (!inst) throw new Error(`「${found.matched}」没有能坐下 ${people} 匹的练习房`);
  if (npcFill && inst.custom && inst.customCourseId !== courseId) {
    throw new Error(`「${found.matched}」没有确认赛道一致的服务器 NPC 补位房。`);
  }
  const willNpcFill = npcFill && serverFillsNpc(inst);
  // 兜底房也可能正好是所选赛道。战绩和回放都跟实际开房赛道走。
  const customRoom = !!inst.custom;
  const actualCourse = customRoom
    ? listCourses().find((candidate) => candidate.id === inst.customCourseId)
    : course;
  const actualCourseLabel = actualCourse
    ? `${cnOfTrack(actualCourse.track)} ${actualCourse.distance}m ${actualCourse.surface === 2 ? '泥地' : '草地'}`
    : `${course.distance}m ${course.surface === 2 ? '泥地' : '草地'}（实际赛场待确认）`;

  const races = Math.max(1, Math.min(REAL_MAX_RACES, Number(b.races) || 10));
  /* 回放场数：0 = 不录；1~10 = 留前几场的逐帧数据。
     这是我们自己存的数据，和游戏里「最多 5 个存档位」无关，不占存档、不用删别人的。 */
  const saveRaces = Math.max(0, Math.min(REPLAY_MAX_RACES, b.saveRaces === undefined ? 1 : Number(b.saveRaces) || 0));
  const cond = {
    season: pickNum(b.season, SEASON_NUM, 3),
    weather: pickNum(b.weather, WEATHER_NUM, 1),
    ground: pickNum(b.ground, GROUND_NUM, 1),
    motivation: b.motivation === undefined ? 2 : Number(b.motivation),
  };

  const c = await getClient();
  const entries = [];
  const failed = [];

  for (const code of used) {
    try {
      const { info } = await fetchByCode(code);
      if (!info) {
        failed.push({ code, error: '没有对应的马（码过期或输错）' });
        continue;
      }
      const h = shape(info, code);
      h.name = umaName(h.cardId, h.charaId);
      // 同一匹马被填了两次（同人同马发的两个 ID）→ 只留一个，否则 race_start 返 102
      if (entries.some((e) => horseKeyOf(e) === horseKeyOf({ viewer_id: info.viewer_id, trained_chara_id: info.trained_chara_id }))) {
        failed.push({ code, error: '和前面某个 ID 是同一匹马，跳过' });
        continue;
      }
      entries.push({
        viewer_id: info.viewer_id,
        trained_chara_id: info.trained_chara_id,
        // 用户改过跑法就用他的，没改沿用存档里的原跑法
        running_style: styleWant.get(code) ?? (Number(info.running_style) || 2),
        isPartner: true,
        code,
        name: h.name,
        owner: h.owner,
        rankScore: h.rankScore,
        cardId: h.cardId,
        stats: h.stats,
      });
    } catch (e) {
      failed.push({ code, error: String(e?.message || e).slice(0, 120) });
    }
    await sleep(300);
  }

  const partnersIn = entries.length;

  // 人不齐就补位：先看服务器能不能代补（会补位的房型），不能才自己拿账号里的马凑
  let filled = 0;
  if (entries.length < people && !willNpcFill) {
    filled = padField(entries, await fillerPool(), people);
    if (entries.length < people) {
      const extra = await codeFillerPool(people - entries.length + 4, new Set(codes));
      filled += padField(entries, extra, people);
    }
  }

  if (entries.length < people && !willNpcFill) {
    throw new Error(
      `这场要 ${people} 匹，账号里最多只凑得出 ${entries.length} 匹` +
      `（搭档 ${partnersIn} + 能补 ${filled} 匹）。把参赛人数调到 ${entries.length}，或者多填几个搭档 ID。`,
    );
  }

  // 逐场真跑
  const agg = new Map();
  const firstRace = [];
  const allRaces = [];       // 每场单场明细（紧凑数组），前端可逐场切换
  const seeds = [];          // 诊断用：每场的随机种子，看是不是每场都在变
  const perRace = [];        // 诊断用：每场每匹的名次
  const npcPerRace = [];     // NPC 补位统计：每场各跑法人数 + 评分区间
  let okCount = 0;
  let npcFilledActual = null;  // 第一场跑完按实际场上 NPC 数修正，别用「预计补几个」骗人
  /* 回放：开跑前由用户决定「录不录」「留几场」。默认只留 1 场（1 场 ≈ 60KB），
     多留几场是为了能回看不同场次，不是在游戏里占存档位。 */
  const replayOn = b.replay !== false && saveRaces > 0;
  const replayRefs = [];       // 落盘后的引用（[{ id, race, horses, distance }]），结果里只带这个

  /* 暂停太久就自动收尾：队列是全局串行的，一个人暂停后走掉会把所有人的真跑堵死 */
  const PAUSE_MAX_MS = 10 * 60 * 1000;

  for (let i = 0; i < races; i++) {
    /* 暂停：原地等，不碰游戏接口；同时按秒刷一次进度，
       避免「暂停中」被 5 分钟无进展的看门狗误判成卡死。 */
    if (ctrl) {
      while (ctrl.paused && !ctrl.stop) {
        try { onProgress?.(okCount, races); } catch { /* 进度回调坏了不能影响恢复 */ }
        if (Date.now() - (ctrl.pausedAt || Date.now()) > PAUSE_MAX_MS) {
          log(`真跑暂停超过 ${PAUSE_MAX_MS / 60000} 分钟，自动按「结束」收尾`);
          ctrl.stop = true;
          ctrl.stopMode = 'end';
          break;
        }
        await sleep(1000);
      }
      if (ctrl.stop) {
        ctrl.stopped = true;
        ctrl.stoppedAt = okCount;
        break;
      }
    }
    // 只给前 saveRaces 场带逐帧数据，后面的不构造（省内存也省盘）
    const wantReplay = replayOn && okCount < saveRaces;
    const r = await runOneReal(c, entries, {
      instance: inst,
      entryNum: people,
      replay: wantReplay,
      courseId: actualCourse?.id ?? 0,
      courseDistance: course.distance,
      courseSurface: course.surface,
      ...cond,
    });
    if (!r.ok) {
      failed.push({ code: null, error: `第 ${i + 1} 场：${r.error}` });
      await sleep(700);
      continue;
    }
    okCount++;
    if (r.npcStats) npcPerRace.push({ race: i + 1, ...r.npcStats });
    if (okCount === 1) {
      // 实测：场上到底有几匹 NPC。房型 npc 号不能保证会补（1008~1015、2000 系都不补）
      npcFilledActual = r.horses.filter((h) => h.npc).length;
      if (willNpcFill && !customRoom) noteNpcProbe(inst.instance, npcFilledActual);
    }
    if (r.replay) {
      const ref = saveReplayFile(r.replay, {
        race: i + 1,
        courseLabel: actualCourseLabel,
        raced: races,
      });
      if (ref) replayRefs.push(ref);
    }
    seeds.push(r.seed);
    const line = new Array(entries.length).fill(null);
    for (const h of r.horses) if (h.idx < entries.length) line[h.idx] = h.rank;
    perRace.push(line);
    if (r.horses.some((h) => entries[h.idx] && h.trainedCharaMatch === false)) {
      failed.push({ code: null, error: `第 ${i + 1} 场：服务端返回的马顺序对不上` });
    }
    for (const h of r.horses) {
      if (!entries[h.idx]) continue;   // 服务器补的 NPC 没有 entry，不进战绩表
      const a = agg.get(h.idx) || {
        wins: 0, top3: 0, ranks: [], times: [], blocked: [],
        skillFired: [], skillCount: [], skills: new Map(),
        styleActual: [], popularity: [], fanCount: [],
        skillAll: new Set(), badStart: 0, badStartSum: 0,
        competeFight: 0, conserve: 0, spurt: 0, platform: [],
      };
      if (h.rank === 1) a.wins++;
      if (h.rank <= 3) a.top3++;
      a.ranks.push(h.rank);
      // 出迟：服务端 startDelay（秒），阈值 >0.08 判起跑失误（同内核 is_badstart 口径）
      const d = Number(h.startDelay);
      if (Number.isFinite(d) && d > 0.08) a.badStart++;
      if (Number.isFinite(d)) a.badStartSum += d;
      // 追比（终盘同位竞争）：只数 COMPETE_FIGHT(5)，它在比赛最后 80%~97% 触发。
      // COMPETE_TOP(4 序盘)/COMPETE_BEFORE_SPURT(8 中盘取位) 是别的机制，不计入。
      if (h.compete?.fight > 0) a.competeFight++;
      // 温存：STAMINA_KEEP（进入持久力温存）发生的场数
      if (h.conserve?.keep > 0) a.conserve++;
      // 终盘冲刺：引擎 results.lastSpurtDistance > 0 判冲过，按场计
      if (h.spurted) a.spurt++;
      // 冲刺平台速度：末段速度众数（cm/s）。取均值聚合，对外除 100 显示 m/s。
      // 和完赛时间 r=-0.97、名次 r=-0.64，比「峰值」干净（峰值是技能瞬时脉冲）。
      if (Number.isFinite(h.platformSpeed)) a.platform.push(h.platformSpeed);
      if (h.finishTime) a.times.push(h.finishTime);
      if (Number(h.popularity) > 0) a.popularity.push(Number(h.popularity));
      if (Number(h.fanCount) > 0) a.fanCount.push(Number(h.fanCount));
      a.blocked.push(h.blockedRate ?? 0);
      a.skillFired.push(h.skillFired ?? 0);
      a.skillCount.push(h.skillCount ?? 0);
      for (const sid of h.skillIds || []) a.skills.set(sid, (a.skills.get(sid) || 0) + 1);
      for (const sid of h.skillIdsAll || []) a.skillAll.add(Number(sid));
      if (Number(h.runningStyle) >= 1) a.styleActual.push(Number(h.runningStyle));
      agg.set(h.idx, a);
    }
    /* 单场明细：每场都留（紧凑数组，300 场约 100KB），不再只留第 1 场。
       列序：[idx, 名次, 完赛秒, 着差, 闸位, 技能发动, 带技能数, 被挡%, 起跑延迟秒, 追比次数, 温存次数, 终盘冲刺]
       NPC 不进明细表，和战绩表口径一致（服务器补的马每场都换，没法当固定阵容看）。 */
    const raceRows = [];
    for (const h of r.horses) {
      if (!entries[h.idx]) continue;
      raceRows.push([
        h.idx,
        h.rank,
        Number.isFinite(h.finishTime) ? +h.finishTime.toFixed(2) : null,
        Number.isFinite(h.diff) ? +h.diff.toFixed(2) : null,
        h.frameOrder,
        h.skillFired ?? 0,
        h.skillCount ?? 0,
        Number.isFinite(h.blockedRate) ? +h.blockedRate.toFixed(1) : 0,
        Number.isFinite(h.startDelay) ? +h.startDelay.toFixed(3) : 0,
        h.compete?.fight ?? 0,
        h.conserve?.keep ?? 0,
        h.spurted ? 1 : 0,
      ]);
    }
    raceRows.sort((a, b) => a[1] - b[1]);
    allRaces.push({ n: i + 1, t: raceRows });

    // 老字段先场明细保留：取第一场成功跑起来的（以前是 i===0，首场失败就空了）
    if (allRaces.length === 1) {
      for (const [idx, rank, time, diff, frame, sf, sc, br, sd, cp, cv, sp] of raceRows) {
        const e = entries[idx] || {};
        firstRace.push({
          name: e.name,
          code: e.code,
          owner: e.owner,
          isFiller: !e.isPartner,
          rank,
          finishTime: time,
          diff,
          frameOrder: frame,
          blockedRate: br,
          startDelay: sd,
          badStart: Number(sd) > 0.08,
          skillFired: sf,
          skillCount: sc,
          compete: cp,
          conserve: cv,
          spurted: !!sp,
        });
      }
    }
    try { onProgress?.(okCount, races); } catch { /* 进度回调坏了不能影响比赛 */ }
    await sleep(650);
  }

  if (!okCount) {
    if (ctrl?.stopped) throw new Error('已经结束了，但一场都还没跑完，没有成绩可以看');
    const why = failed.slice(0, 3).map((f) => f.error).join('；');
    throw new Error(`一场都没跑起来（${why || '游戏接口拒绝了'}）`);
  }

  const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
  // 众数：服务端每场回报的实际跑法可能有抖动，取出现最多的那个当「实际跑法」
  const modeOf = (arr) => {
    const m = new Map();
    for (const x of arr) m.set(x, (m.get(x) || 0) + 1);
    let best = null;
    let bn = -1;
    for (const [k, n] of m) if (n > bn) { bn = n; best = k; }
    return best;
  };
  const field = [];
  for (const [idx, a] of agg) {
    const e = entries[idx];
    field.push({
      idx,
      name: e?.name,
      code: e?.code,
      owner: e?.owner,
      rankScore: e?.rankScore,
      isFiller: !e?.isPartner,
      winRate: +(a.wins / okCount * 100).toFixed(1),
      top3Rate: +(a.top3 / okCount * 100).toFixed(1),
      avgRank: +avg(a.ranks).toFixed(2),
      bestTime: a.times.length ? +Math.min(...a.times).toFixed(2) : null,
      avgTime: a.times.length ? +avg(a.times).toFixed(2) : null,
      blockedRate: +avg(a.blocked).toFixed(1),
      // 人気（赛前人気顺位）与养成粉丝数：服务端直给，同一匹马跨场稳定，取众数
      popularity: a.popularity.length ? modeOf(a.popularity) : null,
      fanCount: a.fanCount.length ? modeOf(a.fanCount) : 0,
      // 终盘冲刺率：引擎判 lastSpurtDistance>0 的场数占比（不是 HP 帧占比）
      spurtRate: +(a.spurt / okCount * 100).toFixed(1),
      // 冲刺平台速度 m/s：终盘实际维持的目标速度（末段众数的均值）。
      // 这才是「最大冲刺速度」的可测代理——和完赛时间 r=-0.97。
      platformSpeed: a.platform.length ? +(avg(a.platform) / 100).toFixed(2) : null,
      // 出迟率：startDelay>0.08 的场数占比；平均起跑延迟（秒）方便看程度
      badStartRate: +(a.badStart / okCount * 100).toFixed(1),
      avgStartDelay: a.badStartSum ? +(a.badStartSum / okCount).toFixed(3) : 0,
      // 追比 / 温存：引擎事件直给。率＝发生过该事件的场数占比
      competeRate: +(a.competeFight / okCount * 100).toFixed(1),   // 终盘追比（COMPETE_FIGHT，仅终盘段）
      conserveRate: +(a.conserve / okCount * 100).toFixed(1),      // 进入过持久力温存
      // 技能：每场发动的个数 + 具体哪些技能、各发动了几成场次
      skillFiredAvg: +avg(a.skillFired).toFixed(1),
      skillCarried: Math.max(0, ...a.skillCount),
      // 带了但一场都没发动的技能也要列出来（rate=0、fired=false），
      // 否则「带走 6 个只发动 2 个」看不出是哪 4 个死了
      skills: [...new Set([...a.skillAll, ...[...a.skills.keys()].map(Number)])]
        .filter((id) => Number.isFinite(id) && id > 0)
        .map((id) => {
          const n = a.skills.get(id) || a.skills.get(String(id)) || 0;
          return {
            id: Number(id),
            name: skillName(id),
            races: n,                       // 有几场发动过（一场内多次只算一次）
            rate: +(Math.min(100, (n / okCount) * 100)).toFixed(1),
            fired: n > 0,
          };
        })
        .sort((x, y) => y.rate - x.rate || x.name.localeCompare(y.name)),
      // 跑法：发出去的和服务端回报的实际跑法，对不上就是服务端没认
      styleRequested: Number(e?.running_style) || null,
      styleActual: modeOf(a.styleActual),
    });
  }
  field.sort((x, y) => y.winRate - x.winRate || x.avgRank - y.avgRank);

  /* NPC 补位统计：跑法分布 + 评分区间。
     口径 = 五项属性（速度/耐力/力量/毅力/智力）合计；服务端只给属性，没有官方评价点字段。
     ⚠️ NPC 每场重抽，所以看「平均每场」和「各场明细」，不要把它们当成固定阵容。 */
  let npcSummary = null;
  if (npcPerRace.length) {
    const keys = ['逃', '先', '差', '追'];
    const all = npcPerRace.flatMap((r) => r.scores || []);
    const byStyle = Object.fromEntries(keys.map((k) => [k, 0]));
    for (const r of npcPerRace) for (const k of keys) byStyle[k] += r.byStyle?.[k] || 0;
    const avg = all.length ? all.reduce((a, b) => a + b, 0) / all.length : 0;
    npcSummary = {
      races: npcPerRace.length,
      count: all.length,
      perRace: +(all.length / npcPerRace.length).toFixed(1),
      byStyle,
      byStyleAvg: Object.fromEntries(keys.map((k) => [k, +(byStyle[k] / npcPerRace.length).toFixed(1)])),
      avg: +avg.toFixed(1),
      max: all.length ? Math.max(...all) : 0,
      min: all.length ? Math.min(...all) : 0,
    };
  }

  return {
    ok: true,
    real: true,
    course: actualCourse
      ? { ...actualCourse, label: actualCourseLabel }
      : { id: 0, distance: course.distance, surface: course.surface, label: actualCourseLabel },
    requestedCourseId: courseId,
    condition: cond,
    instance: inst.instance,
    people,
    entryNum: entries.length,
    instanceEntry: inst.entry,
    // 三种房型都绑定到所选赛道。
    roomKind: customRoom ? inst.roomKind || 'custom' : 'practice',
    roomName: customRoom ? inst.customName || '' : '练习房',
    roomPrefer,
    instanceSource: customRoom ? (inst.roomKind === 'g1' ? 'g1' : 'custom') : 'practice',
    instanceTrack: customRoom ? cnOfTrack(inst.customTrack) || '' : cnOfTrack(course.track),
    instanceTrackHit: customRoom ? !!inst.customTrackHit : true,
    instanceNote: customRoom ? `${inst.customName || '自定义房'}：${actualCourseLabel}` : '',
    partners: partnersIn,
    // npcFilled 用实测值：房型写着"会补"但服务端没补时，这里要老实显示 0
    npcFilled: npcFilledActual != null ? npcFilledActual : willNpcFill ? Math.max(0, people - entries.length) : 0,
    npcFillMiss: npcFill && willNpcFill && npcFilledActual === 0,   // 勾了、房型号称会补，实际没补
    npcFill,
    npc: npcSummary,          // 汇总：跑法分布 + 评分（平均/最高/最低）
    npcPerRace,               // 各场明细（NPC 每场重抽，逐场看）
    raced: okCount,
    requested: races,
    /* 中途「结束」/「暂停超时」收尾：raced < requested，前端要如实标出来，
       别让人以为这是完整 100 场的分布 */
    stopped: !!ctrl?.stopped,
    stopMode: ctrl?.stopMode || null,
    filledBySelf: filled,
    skipped: skipped.length,
    failed,
    field,
    firstRace,
    races: allRaces,           // 每场明细：[{n:第几场, t:[[idx,名次,秒,着差,闸,技能,携带,被挡]]}]
    replays: replayRefs,       // 回放引用（[{id,race,horses,distance,tMax}]），点开再取 /api/replay/<id>
    replayOn,
    saveRaces,
    // 诊断：种子真变了说明每场是独立随机；种子重复就是同一场在重播
    debug: b.debug ? {
      seeds,
      perRace,
      entries: entries.map((e) => ({
        name: e.name, owner: e.owner, rank: e.rankScore,
        filler: !e.isPartner, stats: e.stats,
      })),
    } : undefined,
    model: '名次/时间/着差/堵车全部来自 race_scenario',
  };
}

/* ---------- 页面 ---------- */

const safe = (s) => s.replace(/<\/script/gi, '<\\/script');
let pageCache = null;
let pageAt = 0;

function buildPage() {
  // 5 秒缓存：改前端文件后刷新就能看到，不用重启服务
  if (pageCache && Date.now() - pageAt < 5000) return pageCache;
  const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
  const html = read('app/template.html')
    .replace('/*CSS*/', () => read('app/style.css'))
    .replace('/*DATA*/', () => safe(read('dist/data.js')))
    .replace('/*SIM*/', () => safe(read('dist/sim.js')))
    .replace('/*APP*/', () => safe(read('app/app.js')));
  pageCache = html;
  pageAt = Date.now();
  return html;
}

/* ---------- HTTP ---------- */

const json = (res, code, body) => {
  const s = JSON.stringify(body);
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(s),
    'Cache-Control': 'no-store',
  });
  res.end(s);
};

/* ---------- 登录页（独立静态文件，不参与 build 内联） ---------- */
let LOGIN_HTML = null;
function loginPage() {
  if (LOGIN_HTML) return LOGIN_HTML;
  try {
    LOGIN_HTML = fs.readFileSync(path.join(ROOT, 'app', 'login.html'), 'utf8');
  } catch {
    LOGIN_HTML = `<!DOCTYPE html><meta charset="utf-8"><h1>缺少 app/login.html</h1>
<p>请确认安装目录完整，或重新解压安装包。</p>`;
  }
  return LOGIN_HTML;
}

function body(req, limit = 2 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        reject(new Error('请求体太大'));
        req.destroy();
      } else chunks.push(c);
    });
    req.on('end', () => {
      try {
        resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {});
      } catch (e) {
        reject(new Error('JSON 解析失败'));
      }
    });
    req.on('error', reject);
  });
}

/* ---------- 结果留存（刷新就没了，也没法回头对比；存一份到磁盘） ---------- */
const RUNS_DIR = path.join(ROOT, 'data', 'runs');
const RUNS_MAX = 200; // 战绩留存上限：40→200（11-24，避免早期场次被快速轮转清掉）
const REPLAYS_DIR = path.join(ROOT, 'data', 'replays');
const REPLAYS_MAX = 120;  // 回放文件上限（每场一个，约 60KB → 最多 ~7MB）
const ICONS_DIR = path.join(ROOT, 'data', 'icons');

/* 回放不塞进战绩 JSON（一场 60KB × 最多 10 场会把 200 条记录撑到几十 MB），
   单独落一个文件，结果里只带 id。用户选了"留几场"就是留在这里。 */
function saveReplayFile(data, meta = {}) {
  try {
    fs.mkdirSync(REPLAYS_DIR, { recursive: true });
    const id = `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    const t = data.t || [];
    const payload = {
      ...data,
      meta: {
        ...meta,
        at: Date.now(),
        tMax: t.length ? t[t.length - 1] : 0,
      },
    };
    fs.writeFileSync(path.join(REPLAYS_DIR, `${id}.json`), JSON.stringify(payload));
    // 轮转：只留最近 REPLAYS_MAX 个
    const files = fs
      .readdirSync(REPLAYS_DIR)
      .filter((f) => f.endsWith('.json'))
      .map((f) => {
        const full = path.join(REPLAYS_DIR, f);
        try {
          return { f: full, m: fs.statSync(full).mtimeMs };
        } catch {
          return null;
        }
      })
      .filter(Boolean)
      .sort((a, b) => b.m - a.m);
    for (const x of files.slice(REPLAYS_MAX)) {
      try { fs.unlinkSync(x.f); } catch { /* noop */ }
    }
    return {
      id,
      race: meta.race || 0,
      horses: (data.horses || []).length,
      distance: data.course?.distance || 0,
      tMax: payload.meta.tMax,
    };
  } catch (e) {
    log('存回放失败', e?.message);
    return null;
  }
}

function readReplay(id) {
  if (!/^p[0-9a-z]{4,24}$/.test(String(id || ''))) return null;
  try {
    const data = JSON.parse(fs.readFileSync(path.join(REPLAYS_DIR, `${id}.json`), 'utf8'));
    // 老回放里固化的是日文技能名（vendor 表），按结果页同一份中文表现场覆盖；
    // 中文表查不到的保留原值（可能是新技能，总比显示一串 id 强）。
    if (data && data.skills) {
      for (const id0 of Object.keys(data.skills)) {
        const cn = (SKILL_NAMES[id0] || [])[0];
        if (cn) data.skills[id0] = cn;
      }
    }
    return data;
  } catch {
    return null;
  }
}

function listRuns(limit = 8) {
  let files = [];
  try {
    files = fs.readdirSync(RUNS_DIR).filter((f) => f.endsWith('.json'));
  } catch {
    return [];
  }
  const items = files
    .map((f) => {
      const full = path.join(RUNS_DIR, f);
      try {
        return { f: full, m: fs.statSync(full).mtimeMs };
      } catch {
        return null;
      }
    })
    .filter(Boolean)
    .sort((a, b) => b.m - a.m)
    .slice(0, Math.max(1, Math.min(50, limit)));
  const out = [];
  for (const it of items) {
    try {
      const rec = JSON.parse(fs.readFileSync(it.f, 'utf8'));
      const r = rec.result || {};
      out.push({
        id: rec.id,
        at: rec.at,
        courseLabel: r.course?.label || '',
        people: r.people || 0,
        partners: r.partners || 0,
        filledBySelf: r.filledBySelf || 0,
        raced: r.raced || 0,
        top: (r.field || []).slice(0, 3).map((f) => ({
          name: f.name,
          winRate: f.winRate,
          isFiller: !!f.isFiller,
        })),
      });
    } catch { /* 坏掉的记录跳过 */ }
  }
  return out;
}

function readRun(id) {
  if (!/^r[0-9a-z]{1,16}$/.test(String(id || ''))) return null;
  try {
    return JSON.parse(fs.readFileSync(path.join(RUNS_DIR, `${id}.json`), 'utf8'));
  } catch {
    return null;
  }
}

function saveRun(result) {
  try {
    fs.mkdirSync(RUNS_DIR, { recursive: true });
    const at = Date.now();
    const id = `r${at.toString(36)}`;
    fs.writeFileSync(path.join(RUNS_DIR, `${id}.json`), JSON.stringify({ id, at, result }));
    // 只留最近 RUNS_MAX 条
    const files = fs
      .readdirSync(RUNS_DIR)
      .filter((f) => f.endsWith('.json'))
      .map((f) => {
        const full = path.join(RUNS_DIR, f);
        try {
          return { f: full, m: fs.statSync(full).mtimeMs };
        } catch {
          return null;
        }
      })
      .filter(Boolean)
      .sort((a, b) => b.m - a.m);
    for (const x of files.slice(RUNS_MAX)) {
      try {
        fs.unlinkSync(x.f);
      } catch { /* noop */ }
    }
    return id;
  } catch (e) {
    log('存结果失败', e?.message);
    return null;
  }
}

/* ---------- 长任务（100/300 场要跑几分钟，不能干等一个 HTTP 响应） ---------- */
const jobs = new Map();
const JOB_TTL = 30 * 60 * 1000;
const QUEUE_MAX = 4;          // 排队上限：一个人连点 5 个 300 场就能把账号占死
const queue = [];             // 等待开跑的任务
let runningJob = null;        // 正在碰游戏接口的那个（同一时刻只能有一个）

const JOB_STALL_MS = 5 * 60 * 1000;  // 串行队列看门狗：5 分钟一点进展都没有就判卡死

setInterval(() => {
  const now = Date.now();
  for (const [k, v] of jobs) {
    if (now - v.at > JOB_TTL && v.state !== 'running' && v.state !== 'queued') jobs.delete(k);
  }
  /* 卡死兜底：账号只有一个，所有真跑串行排队。只要有一个任务卡在某个不返回的
     请求上，后面所有人都会永远「排队中」（2026-11-19 02:02 就是这样堵死的）。
     protocol.mjs 里已给 fetch 加了超时，这里再兜一层：真跑无进展就释放队列。 */
  if (runningJob) {
    const job = jobs.get(runningJob);
    if (job && job.state === 'running' && !job.paused && now - job.at > JOB_STALL_MS) {
      job.state = 'error';
      job.error = '跑太久了（5 分钟没有任何进展），已中止，重新点一次';
      job.aborted = true;
      job.at = now;
      runningJob = null;
      log('真跑卡死，已释放队列');
      pump();
    }
  }
}, 60_000).unref?.();

function queuePos(id) {
  const i = queue.findIndex((x) => x.id === id);
  return i < 0 ? 0 : i;
}

/* 账号只有一个：两个人同时点「跑起来」会抢登录态、互相 102/205，所以必须串行 */
function pump() {
  if (runningJob) return;
  const next = queue.shift();
  if (!next) return;
  runningJob = next.id;
  next.job.state = 'running';
  next.job.at = Date.now();
  realRaceByCodes(next.b, (done, total) => {
    next.job.done = done;
    next.job.total = total;
    next.job.at = Date.now();
  }, next.job.ctrl)
    .then((r) => {
      if (next.job.aborted) return;   // 已被看门狗判死，别把状态改回 done
      next.job.result = r;
      next.job.state = 'done';
      // 存一份：刷新页面还能找回，也能把 #r=xxx 的链接发给别人
      try {
        const runId = saveRun(r);
        if (runId) next.job.result = { ...r, runId };
      } catch { /* 存盘失败不影响这次结果 */ }
      log(`真跑完成 ${next.job.done}/${next.job.total} 场${r?.npcFill ? '（NPC 补位）' : ''}`);
      next.resolve(next.job.result);
    })
    .catch((e) => {
      if (next.job.aborted) return;
      next.job.error = String(e?.message || e).slice(0, 300);
      next.job.state = 'error';
      // ⚠️ 这里原来只把错误塞进 job 状态给前端看，不落日志 —— 结果 19:17 那次
      //    真跑失败后，日志里只有 process CPU 空转，事后完全查不出为什么没出成绩。
      log(`真跑失败（已跑 ${next.job.done}/${next.job.total} 场）：${next.job.error}`);
      next.reject(e);
    })
    .finally(() => {
      if (next.job.aborted) return;   // runningJob 已由看门狗置空并推进，别动下一个任务
      next.job.at = Date.now();
      runningJob = null;
      pump();
    });
}

function enqueue(b) {
  if (queue.length >= QUEUE_MAX) {
    throw new Error(`前面还有 ${queue.length} 个任务没跑完，等会儿再点`);
  }
  const id = Math.random().toString(36).slice(2, 10);
  const job = {
    done: 0,
    total: Math.max(1, Math.min(REAL_MAX_RACES, Number(b.races) || 10)),
    state: 'queued',
    at: Date.now(),
    paused: false,
    // 暂停 / 结束的控制信号（存在 job 上，重启就没了，符合「重启即清」的预期）
    ctrl: { stop: false, paused: false, pausedAt: 0, stopMode: null, stopped: false },
  };
  const ahead = queue.length + (runningJob ? 1 : 0);
  let resolve, reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  promise.catch(() => {});     // 只要进度的那条路不 await，别报未处理拒绝
  queue.push({ id, b, job, resolve, reject });
  jobs.set(id, job);
  pump();
  return { id, job, ahead, promise };
}

function startJob(b) {
  return enqueue(b);
}

/* ---------- 搭档码缓存 ----------
   目的：填过码的人离开页面／关掉浏览器，下次回来不用重新输。
   键 = IP + 浏览器 id（localStorage 里的随机串）：同一设备同一浏览器精确命中，
   同一 IP 换浏览器或同一浏览器换网络都有兜底，30 天过期。 */
const CODES_FILE = path.join(DATA_DIR, 'codes-cache.json');
const CODES_TTL = 30 * 24 * 3600 * 1000;
const CODES_MAX = 800;
let codesCache = null;
let codesDirty = false;

function loadCodes() {
  if (codesCache) return codesCache;
  try {
    const j = JSON.parse(fs.readFileSync(CODES_FILE, 'utf8'));
    codesCache = j && typeof j === 'object' ? j : {};
  } catch {
    codesCache = {};
  }
  return codesCache;
}

function flushCodes() {
  if (!codesDirty || !codesCache) return;
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(CODES_FILE, JSON.stringify(codesCache), 'utf8');
    codesDirty = false;
  } catch (e) {
    log('搭档码缓存写盘失败', e.message);
  }
}
setInterval(flushCodes, 20_000).unref?.();

const ipKeyOf = (req) => crypto.createHash('sha1').update(clientIp(req)).digest('hex').slice(0, 16);
const codesKeyOf = (req, bid) =>
  crypto.createHash('sha1').update(`${clientIp(req)}|${String(bid || '')}`).digest('hex').slice(0, 16);

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const external = touch(req, url.pathname); // 访问来源判定（本机/QQ 工具不计）
  accessLog(req, url.pathname);              // 谁在什么时候要了什么（排障）

  try {
    /* ---------- 登录（打包版必走；生产站靠 REQUIRE_LOGIN 开关） ---------- */
    if (req.method === 'GET' && (url.pathname === '/login' || url.pathname === '/login.html')) {
      const page = loginPage();
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(page);
    }

    if (req.method === 'GET' && url.pathname === '/api/login/status') {
      const a = readAccount();
      return json(res, 200, { ok: true, loggedIn: isLoggedIn(), uid: a?.uid || null, dataDir: DATA_DIR });
    }

    if (req.method === 'GET' && url.pathname === '/api/login/qr') {
      try {
        const { authCode, url: qrUrl } = await requestQr();
        const qr = qrcode(0, 'M');
        qr.addData(qrUrl);
        qr.make();
        return json(res, 200, {
          ok: true,
          authCode,
          url: qrUrl,
          svg: qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true }),
        });
      } catch (e) {
        return json(res, 500, { ok: false, error: String(e?.message || e) });
      }
    }

    if (req.method === 'GET' && url.pathname === '/api/login/poll') {
      const code = url.searchParams.get('code') || '';
      if (!code) return json(res, 400, { ok: false, error: '缺少 code' });
      const r = await pollQr(code);
      if (r.status === 'ok') {
        log(`登录成功 uid=${r.uid}，开始建会话`);
        getClient(true).catch((e) => log('[session] 建会话失败', String(e?.message || e).slice(0, 80)));
      }
      return json(res, 200, { ok: true, ...r });
    }

    if (req.method === 'POST' && url.pathname === '/api/login/cookie') {
      try {
        const j = await body(req, 32 * 1024);
        if (!j.SESSDATA || !j.bili_jct) throw new Error('SESSDATA 和 bili_jct 都要填');
        const r = await loginByCookie({ SESSDATA: String(j.SESSDATA), bili_jct: String(j.bili_jct) });
        log(`Cookie 登录成功 uid=${r.uid}，开始建会话`);
        getClient(true).catch((e) => log('[session] 建会话失败', String(e?.message || e).slice(0, 80)));
        return json(res, 200, { ok: true, ...r });
      } catch (e) {
        return json(res, 400, { ok: false, error: String(e?.message || e) });
      }
    }

    if (req.method === 'POST' && url.pathname === '/api/logout') {
      logout();
      client = null;
      return json(res, 200, { ok: true });
    }

    if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) {
      if (REQUIRE_LOGIN && !isLoggedIn()) {
        res.writeHead(302, { Location: '/login', 'Cache-Control': 'no-store' });
        return res.end();
      }
      const html = buildPage();
      const buf = Buffer.from(html, 'utf8');
      const base = {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'Access-Control-Allow-Origin': '*',
      };
      // 页面里内联了赛道/技能表，1.5MB；过公网隧道不压缩要 8 秒
      if (String(req.headers['accept-encoding'] || '').includes('gzip')) {
        const gz = zlib.gzipSync(buf);
        res.writeHead(200, { ...base, 'Content-Encoding': 'gzip', 'Content-Length': gz.length });
        return res.end(gz);
      }
      res.writeHead(200, { ...base, 'Content-Length': buf.length });
      return res.end(buf);
    }

    if (req.method === 'GET' && url.pathname === '/api/npcfill-courses') {
      // 哪些赛道勾了「让服务器补 NPC」真的会补：按人数算，因为房型要坐得下才不会退房
      const people = Math.max(9, Math.min(18, Number(url.searchParams.get('people')) || 9));
      const prefer = url.searchParams.get('prefer');
      const roomPrefer = ['g1', 'custom'].includes(String(prefer)) ? String(prefer) : 'g1';
      const ids = npcFillCourseIds(people, { roomPrefer });
      // 练习房和同赛道的 G1、自定义房分开统计。
      const practice = practiceFillCourseIds(people);
      const practiceSet = new Set(practice);
      return json(res, 200, {
        ok: true, people, roomPrefer,
        courses: ids,
        practice,
        same: ids,
        fallback: ids.filter((id) => !practiceSet.has(id)),
      });
    }

    /* G1 房清单：界面下拉里直接当房间选项列出来，一房一场 */
    if (req.method === 'GET' && url.pathname === '/api/g1-rooms') {
      return json(res, 200, { ok: true, rooms: g1RoomList() });
    }

    /* 所选赛道的 G1 和自定义补位房清单。 */
    if (req.method === 'GET' && url.pathname === '/api/room-options') {
      const courseId = Number(url.searchParams.get('courseId'));
      const people = Math.max(9, Math.min(18, Number(url.searchParams.get('people')) || 9));
      if (!courseId) return json(res, 400, { ok: false, error: '缺 courseId' });
      const found = findCourse(courseId);
      const all = customRoomOptions(courseId, people);
      return json(res, 200, {
        ok: true,
        courseId,
        course: found ? found.matched : '',
        people,
        practiceRooms: practiceFillCount(courseId, people),   // 练习房补位房数量，>0 时优先用它
        g1: all.filter((r) => r.kind === 'g1'),
        custom: all.filter((r) => r.kind === 'custom'),
      });
    }

    if (req.method === 'GET' && url.pathname === '/api/health') {
      let ok = false;
      let viewerId = null;
      let sessionOk = false;
      try {
        const c = await getClient();
        sessionOk = true;
        viewerId = c.viewerId;
        // 真打一发轻接口，别只看对象在不在
        await c.call('load/index', { adid: '' });
        ok = true;
      } catch (e) {
        return json(res, 200, { ok: false, sessionOk, error: String(e?.message || e).slice(0, 200) });
      }
      return json(res, 200, { ok, viewerId, cached: Object.keys(cache).length });
    }

    if (req.method === 'GET' && url.pathname === '/api/courses') {
      return json(res, 200, { ok: true, courses: listCourses() });
    }

    if (req.method === 'POST' && url.pathname === '/api/resolve') {
      const b = await body(req);
      const codes = (Array.isArray(b.codes) ? b.codes : [b.code])
        .map((x) => String(x ?? '').replace(/\D/g, ''))
        .filter(Boolean);
      if (!codes.length) return json(res, 400, { ok: false, error: '没有传搭档 ID' });
      if (codes.length > 16) return json(res, 400, { ok: false, error: '一次最多 16 个' });

      const out = [];
      for (const code of codes) {
        const t0 = Date.now();
        try {
          const { info, cached } = await fetchByCode(code);
          if (!info) {
            out.push({ code, ok: false, error: '这个搭档 ID 没有对应的马（可能已过期或被撤回）' });
          } else {
            out.push({ code, ok: true, cached, ms: Date.now() - t0, horse: shape(info, code) });
          }
        } catch (e) {
          out.push({ code, ok: false, error: String(e?.message || e).slice(0, 160) });
        }
        // 连续敲服务器容易被风控，缓存命中的不用等
        if (!out[out.length - 1].cached) await sleep(350);
      }
      saveCache();
      return json(res, 200, { ok: true, items: out });
    }

    if (req.method === 'POST' && url.pathname === '/api/sim') {
      const b = await body(req);
      const r = runSim(b);
      return json(res, 200, { ok: true, ...r });
    }

    /* 一条龙：给一批搭档码 + 赛道条件，直接出结果（QQ 工具用这个） */
    if (req.method === 'POST' && url.pathname === '/api/race') {
      const b = await body(req);
      const r = await raceByCodes(b);
      return json(res, 200, r);
    }

    /* 真跑：让游戏服务端自己算（真实名次/时间/堵车）
       这条是同步的（QQ 工具在用），也必须排队，不然和网页那边抢账号 */
    if (req.method === 'POST' && url.pathname === '/api/real-race') {
      const b = await body(req);
      if (external) countRun((b.codes || []).length, req);
      let q;
      try {
        q = enqueue(b);
      } catch (e) {
        return json(res, 200, { ok: false, error: String(e.message) });
      }
      try {
        return json(res, 200, await q.promise);
      } catch (e) {
        return json(res, 200, { ok: false, error: String(e?.message || e).slice(0, 300) });
      }
    }

    /* 真跑（任务化）：立刻返回 jobId，网页靠轮询拿进度，跑 100 场也不会卡住请求 */
    if (req.method === 'POST' && url.pathname === '/api/real-race/start') {
      const b = await body(req);
      let q;
      try {
        q = startJob(b);
      } catch (e) {
        return json(res, 200, { ok: false, error: String(e.message) });
      }
      if (external) countRun((b.codes || []).length, req);
      return json(res, 200, {
        ok: true,
        jobId: q.id,
        total: q.job.total,
        queued: q.ahead > 0,
        ahead: q.ahead,
      });
    }

    /* 真跑控制：暂停 / 继续 / 结束（结束＝不跑剩下的，直接出目前这些场次的成绩） */
    if (req.method === 'POST' && url.pathname === '/api/real-race/control') {
      const b = await body(req).catch(() => ({}));
      const jid = String(b.jobId || '');
      const action = String(b.action || '');
      const job = jobs.get(jid);
      if (!job) return json(res, 200, { ok: false, error: '任务没了（服务重启过）' });
      if (!['pause', 'resume', 'end'].includes(action)) {
        return json(res, 200, { ok: false, error: '不认识的动作' });
      }
      // 还在排队：直接从队列摘掉，别占着位置
      if (job.state === 'queued') {
        if (action === 'pause') {
          return json(res, 200, { ok: true, state: job.state, note: '还没轮到跑，暂时不用暂停' });
        }
        const i = queue.findIndex((x) => x.id === jid);
        if (i >= 0) queue.splice(i, 1);
        job.state = 'cancelled';
        job.error = '已取消';
        job.at = Date.now();
        log(`排队中的任务已取消（job ${jid}）`);
        return json(res, 200, { ok: true, state: job.state });
      }
      if (job.state !== 'running') {
        return json(res, 200, { ok: false, error: '这个任务已经结束了' });
      }
      if (action === 'pause') {
        job.ctrl.paused = true;
        job.ctrl.pausedAt = Date.now();
        job.paused = true;
        log(`真跑暂停（已跑 ${job.done}/${job.total} 场）`);
      } else if (action === 'resume') {
        job.ctrl.paused = false;
        job.ctrl.pausedAt = 0;
        job.paused = false;
        job.at = Date.now();     // 恢复时重置计时，别被看门狗当成卡住
        log(`真跑继续（已跑 ${job.done}/${job.total} 场）`);
      } else {
        // 结束：暂停也要一起解掉，否则循环还卡在等恢复
        job.ctrl.stop = true;
        job.ctrl.stopMode = 'end';
        job.ctrl.paused = false;
        job.paused = false;
        log(`真跑结束（已跑 ${job.done}/${job.total} 场，按当前成绩收尾）`);
      }
      return json(res, 200, { ok: true, state: job.state, paused: !!job.paused });
    }

    /* 搭档码缓存：同一 IP + 同一浏览器，离开再回来不用重填 */
    if (req.method === 'POST' && url.pathname === '/api/codes/save') {
      const b = await body(req).catch(() => ({}));
      const bid = String(b.bid || '').slice(0, 40);
      const list = (Array.isArray(b.codes) ? b.codes : [])
        .map((x) => String(x ?? '').replace(/\D/g, ''))
        .filter((x) => x.length >= 7)
        .slice(0, 18);
      if (!list.length) {
        // 空数组 = 「清空」：把这条记录删掉，否则下次回来又被恢复
        const cache0 = loadCodes();
        const k0 = codesKeyOf(req, bid);
        if (cache0[k0]) {
          delete cache0[k0];
          codesDirty = true;
        }
        return json(res, 200, { ok: true, saved: 0 });
      }
      const cache = loadCodes();
      cache[codesKeyOf(req, bid)] = { codes: list, at: Date.now(), ip: ipKeyOf(req), bid };
      // 顺手清过期 + 超量（留最近的）
      const now = Date.now();
      const rows = Object.entries(cache).filter(([, v]) => v && now - (v.at || 0) < CODES_TTL);
      rows.sort((x, y) => (y[1].at || 0) - (x[1].at || 0));
      codesCache = Object.fromEntries(rows.slice(0, CODES_MAX));
      codesDirty = true;
      return json(res, 200, { ok: true, saved: list.length });
    }

    if (req.method === 'GET' && url.pathname === '/api/codes') {
      const bid = String(url.searchParams.get('bid') || '').slice(0, 40);
      const cache = loadCodes();
      const now = Date.now();
      const fresh = (v) => v && Array.isArray(v.codes) && v.codes.length > 0 && now - (v.at || 0) < CODES_TTL;
      let hit = cache[codesKeyOf(req, bid)];
      // 同一浏览器换了网络（家里 wifi / 手机流量）也认得出来
      if (!fresh(hit) && bid) {
        hit = Object.values(cache)
          .filter((v) => fresh(v) && v.bid === bid)
          .sort((x, y) => (y.at || 0) - (x.at || 0))[0];
      }
      // 同一台机器换了浏览器：退回这个 IP 最近用过的那组
      if (!fresh(hit)) {
        hit = Object.values(cache)
          .filter((v) => fresh(v) && v.ip === ipKeyOf(req))
          .sort((x, y) => (y.at || 0) - (x.at || 0))[0];
      }
      if (!fresh(hit)) return json(res, 200, { ok: true, codes: [], at: 0 });
      return json(res, 200, { ok: true, codes: hit.codes, at: hit.at });
    }

    /* 最近跑过的结果（留存）—— 暂停对外：详情里有别人填的码和号主，
     * 页面也已不再展示。等做了按人隔离再放出来。本机排障仍可读。 */
    if (req.method === 'GET' && url.pathname === '/api/runs') {
      if (fromOutside(req)) return json(res, 404, { ok: false, error: 'not found' });
      const n = Number(url.searchParams.get('limit') || 8);
      return json(res, 200, { ok: true, runs: listRuns(Number.isFinite(n) ? n : 8) });
    }

    if (req.method === 'GET' && url.pathname.startsWith('/api/runs/')) {
      if (fromOutside(req)) return json(res, 404, { ok: false, error: 'not found' });
      const id = url.pathname.slice('/api/runs/'.length);
      const rec = readRun(id);
      if (!rec) return json(res, 404, { ok: false, error: '这条记录没了' });
      return json(res, 200, { ok: true, run: rec });
    }

    /* 访问统计（只给汇总数字，不含 IP）—— 内部数据，只给本机 */
    if (req.method === 'GET' && url.pathname === '/api/stats') {
      if (fromOutside(req)) return json(res, 404, { ok: false, error: 'not found' });
      return json(res, 200, { ok: true, online: presenceList().length, ...statsSummary() });
    }

    /* 隧道探活：只要 200，不返回任何数据。给 tunnel-watch.ps1 用（它从公网地址访问） */
    if (req.method === 'GET' && url.pathname === '/api/ping') {
      return json(res, 200, { ok: true });
    }

    /* 页面心跳：判断"现在还有几个人开着"（静态页面加载完就没有请求，光靠日志看不出来） */
    if (req.method === 'POST' && url.pathname === '/api/ping') {
      const b = await body(req).catch(() => ({}));
      const sid = String(b.sid || '').slice(0, 40) || clientIp(req);
      const now = Date.now();
      const old = presence.get(sid);
      presence.set(sid, {
        ip: crypto.createHash('sha1').update(clientIp(req)).digest('hex').slice(0, 8),
        ua: String(req.headers['user-agent'] || '').slice(0, 60),
        first: old?.first || now,
        last: now,
        n: (old?.n || 0) + 1,
      });
      return json(res, 200, { ok: true, online: presenceList().length });
    }

    /* 现在在线几个人（70 秒内有心跳算在线）—— 内部数据，只给本机 */
    if (req.method === 'GET' && url.pathname === '/api/online') {
      if (fromOutside(req)) return json(res, 404, { ok: false, error: 'not found' });
      const list = presenceList();
      return json(res, 200, { ok: true, online: list.length, list });
    }

    /* 关页面时喊一声，立刻下线（浏览器不一定发得出去，所以还有 TTL 兜底） */
    if (req.method === 'POST' && url.pathname === '/api/bye') {
      const b = await body(req).catch(() => ({}));
      if (b.sid) presence.delete(String(b.sid).slice(0, 40));
      return json(res, 200, { ok: true, online: presenceList().length });
    }

    if (req.method === 'GET' && url.pathname === '/api/real-race/progress') {
      const jid = url.searchParams.get('jobId') || '';
      const job = jobs.get(jid);
      if (!job) return json(res, 200, { ok: false, error: '任务没了（服务重启过）' });
      const queued = job.state === 'queued';
      const paused = !!job.paused;
      return json(res, 200, {
        ok: true,
        // running 仍表示「还没结束」：排队、暂停都算 —— 老前端靠它判断收尾
        running: job.state === 'queued' || job.state === 'running',
        state: job.state,
        queued,
        paused,
        ahead: queued ? queuePos(jid) + (runningJob ? 1 : 0) : 0,
        done: job.done,
        total: job.total,
        error: job.error,
        result: job.state === 'done' ? job.result : undefined,
      });
    }

    /* ---------- 回放 ---------- */

    /* 播放页：/replay?id=pXXXX。数据直接内联进页面（一次请求，弱网也不用等第二次） */
    if (req.method === 'GET' && (url.pathname === '/replay' || url.pathname === '/replay.html')) {
      const id = String(url.searchParams.get('id') || '').replace(/[^0-9a-z]/g, '').slice(0, 24);
      const data = readReplay(id);
      let html;
      try {
        html = fs.readFileSync(path.join(ROOT, 'app', 'replay.html'), 'utf8');
      } catch {
        return json(res, 404, { ok: false, error: '回放页还没生成（app/replay.html 不存在）' });
      }
      if (!data) {
        return json(res, 404, { ok: false, error: '这条回放没了（服务重启过，或被轮转清掉了）' });
      }
      const payload = JSON.stringify(data).replace(/<\//g, '<\\/');
      html = html.replace('/*REPLAY_DATA*/', () => payload);
      const buf = Buffer.from(html, 'utf8');
      const head = {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'Access-Control-Allow-Origin': '*',
      };
      if (String(req.headers['accept-encoding'] || '').includes('gzip')) {
        const gz = zlib.gzipSync(buf);
        res.writeHead(200, { ...head, 'Content-Encoding': 'gzip', 'Content-Length': gz.length });
        return res.end(gz);
      }
      res.writeHead(200, { ...head, 'Content-Length': buf.length });
      return res.end(buf);
    }

    /* 回放原始数据（给结果页的「速度 / 体力曲线」用） */
    if (req.method === 'GET' && url.pathname.startsWith('/api/replay/')) {
      const id = url.pathname.slice('/api/replay/'.length).replace(/\.json$/, '');
      const data = readReplay(id);
      if (!data) return json(res, 404, { ok: false, error: '这条回放没了（服务重启过，或被轮转清掉了）' });
      return json(res, 200, { ok: true, data });
    }

    /* 马娘立绘：官方素材站转存到本地（同源，canvas 不会被污染；不用人人去外网拉） */
    if (req.method === 'GET' && url.pathname.startsWith('/api/uma-icon/')) {
      const cid = url.pathname.slice('/api/uma-icon/'.length).replace(/\.png$/, '');
      if (!/^\d{2,5}$/.test(cid)) return json(res, 400, { ok: false, error: 'bad chara id' });
      const file = path.join(ICONS_DIR, `${cid}.png`);
      try {
        if (fs.existsSync(file)) {
          const b = fs.readFileSync(file);
          res.writeHead(200, {
            'Content-Type': 'image/png',
            'Content-Length': b.length,
            'Cache-Control': 'public, max-age=2592000',
            'Access-Control-Allow-Origin': '*',
          });
          return res.end(b);
        }
      } catch { /* 读失败就走下载 */ }
      try {
        const meta = await (await fetch(`https://umapyoi.net/api/v1/character/${cid}`)).json();
        const src = meta.sns_icon || meta.thumb_img;
        if (!src) throw new Error('没有图标字段');
        const r = await fetch(src);
        if (!r.ok) throw new Error('下载失败 ' + r.status);
        const b = Buffer.from(await r.arrayBuffer());
        fs.mkdirSync(ICONS_DIR, { recursive: true });
        fs.writeFileSync(file, b);
        res.writeHead(200, {
          'Content-Type': 'image/png',
          'Content-Length': b.length,
          'Cache-Control': 'public, max-age=2592000',
          'Access-Control-Allow-Origin': '*',
        });
        return res.end(b);
      } catch (e) {
        log('立绘取不到', cid, e?.message);
        return json(res, 404, { ok: false, error: '立绘取不到' });
      }
    }

    return json(res, 404, { ok: false, error: '没有这个接口' });
  } catch (e) {
    log('请求出错', url.pathname, e?.message);
    return json(res, 500, { ok: false, error: String(e?.message || e).slice(0, 300) });
  }
});

// 同步真跑接口最长会跑几分钟（任务化接口不受影响）
server.requestTimeout = 600_000;
server.headersTimeout = 65_000;

// 端口被占用就自动往后找（打包版可能和别的程序抢 8799）
let listenPort = PORT;
function startListen() {
  server.listen(listenPort, HOST, () => {
    log(`服务已启动 → http://127.0.0.1:${listenPort}`);
    // 端口可能被自动跳过，把真实地址写下来，start.bat 靠它开浏览器
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(path.join(DATA_DIR, 'current-url.txt'), `http://127.0.0.1:${listenPort}`, 'utf8');
    } catch { /* 写不了不影响服务 */ }
    if (REQUIRE_LOGIN && !isLoggedIn()) log(`还没登录，浏览器会自动跳到 http://127.0.0.1:${listenPort}/login`);
    // 打包版：端口确定后自己开浏览器（bat 里拿不到递增后的端口）
    if (process.env.UMA_OPEN_BROWSER === '1') {
      import('node:child_process')
        .then(({ exec }) => exec(`start "" "http://127.0.0.1:${listenPort}"`, { shell: 'cmd.exe' }))
        .catch(() => {});
    }
    log(`  · 网页：直接在浏览器打开`);
    log(`  · QQ 工具：POST http://${HOST}:${listenPort}/api/sim`);
  });
}
server.on('error', (e) => {
  if (e.code === 'EADDRINUSE' && process.env.UMA_WEB_AUTO_PORT !== '0' && listenPort < PORT + 20) {
    log(`端口 ${listenPort} 被占用，改用 ${listenPort + 1}`);
    listenPort += 1;
    setTimeout(startListen, 200);
  } else {
    log(`启动失败：${e.message}`);
    process.exit(1);
  }
});
startListen();
