#!/usr/bin/env node
/* 练习搭档 ID → 马娘数据
 *
 * 用法：
 *   node tools/partner.mjs login --phone 13800138000    # 发短信
 *   node tools/partner.mjs login --otp 123456           # 换凭据并保存
 *   node tools/partner.mjs fetch 123456789              # 按搭档 ID 取数据
 *   node tools/partner.mjs fetch 123456789 --course 10504
 *   node tools/partner.mjs probe 123456789              # 换着接口试，排查用
 *
 * 凭据存在数据目录的 account.json（明文，仅本机读取）。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { UmaClient } from '../src/game/protocol.mjs';
import { connect } from './_session.mjs';
import { sendSmsCode, loginWithOtp } from '../src/game/bili-sms.mjs';
import { DATA_DIR } from './paths.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// 支持通过 UMA_DATA_DIR 指定凭据与会话数据的存储目录
const STORE = DATA_DIR;
const ACCOUNT = path.join(STORE, 'account.json');
const CHALLENGE = path.join(STORE, 'challenge.json');
const OUT = path.join(ROOT, 'out');

const readJson = (p) => {
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return null;
  }
};
const writeJson = (p, v) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(v, null, 2), 'utf8');
};

function args(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const k = a.slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith('--')) {
        out[k] = next;
        i += 1;
      } else out[k] = true;
    } else out._.push(a);
  }
  return out;
}

/* ---------- 数据表 ---------- */

const loadTable = (f) => readJson(path.join(ROOT, 'data', f)) || {};
const UMAS = loadTable('umas.json');
const SKILL_NAMES = loadTable('skillnames.json');

const APT_LETTER = { 1: 'G', 2: 'F', 3: 'E', 4: 'D', 5: 'C', 6: 'B', 7: 'A', 8: 'S' };
const STRATEGY = { 1: 'NIGE', 2: 'SENKOU', 3: 'SASHI', 4: 'OIKOMI', 5: 'OONIGE' };
const STRATEGY_CN = { 1: '领跑', 2: '跟前', 3: '居中', 4: '后追', 5: '大逃' };

function umaName(info) {
  const cardId = Number(info.card_id || 0);
  const charaId = Number(info.chara_id || 0) || Math.floor(cardId / 100);
  const base = UMAS[String(charaId)];
  const name = Array.isArray(base?.name) ? base.name[0] : '';
  const outfit = base?.outfits?.[String(cardId)] || '';
  if (!name) return `卡${cardId || charaId || '?'}`;
  return outfit ? `${name}${outfit}` : name;
}

function distanceBand(meters) {
  const d = Number(meters) || 2000;
  if (d <= 1400) return 'short';
  if (d <= 1800) return 'mile';
  if (d <= 2400) return 'middle';
  return 'long';
}

/* ---------- 转换 ---------- */

/**
 * 把游戏里的 trained_chara / practice_partner_info 转成模拟器能吃的形状。
 * 游戏只给 1~8 的适性等级，模拟器要 A/B/C，所以按赛道距离取对应档。
 */
export function toSimHorse(info, course = null) {
  const stats = {
    speed: Number(info.speed || 0),
    stamina: Number(info.stamina || 0),
    power: Number(info.power || 0),
    guts: Number(info.guts || 0),
    wisdom: Number(info.wiz ?? info.wisdom ?? 0),
  };
  const styleId = Number(info.running_style || 2);
  const band = distanceBand(course?.distance);
  const surface = course?.surface === 2 ? 'dirt' : 'turf';
  const apt = (v) => APT_LETTER[Number(v)] || 'A';

  const proper = {
    distance: {
      short: apt(info.proper_distance_short),
      mile: apt(info.proper_distance_mile),
      middle: apt(info.proper_distance_middle),
      long: apt(info.proper_distance_long),
    },
    surface: { turf: apt(info.proper_ground_turf), dirt: apt(info.proper_ground_dirt) },
    style: {
      nige: apt(info.proper_running_style_nige),
      senko: apt(info.proper_running_style_senko),
      sashi: apt(info.proper_running_style_sashi),
      oikomi: apt(info.proper_running_style_oikomi),
    },
  };

  const raw = Array.isArray(info.skill_array) ? info.skill_array : [];
  const skills = [];
  const missing = [];
  for (const s of raw) {
    const id = String(s?.skill_id ?? s);
    if (SKILL_NAMES[id]) skills.push(id);
    else missing.push(id);
  }

  return {
    name: umaName(info),
    strategy: STRATEGY[styleId] || 'SENKOU',
    stats,
    aptDistance: proper.distance[band] || 'A',
    aptSurface: proper.surface[surface] || 'A',
    aptStrategy: proper.style[Object.keys(STRATEGY_CN).length ? {
      NIGE: 'nige', SENKOU: 'senko', SASHI: 'sashi', OIKOMI: 'oikomi', OONIGE: 'nige',
    }[STRATEGY[styleId]] : 'senko'] || 'A',
    skills,
    proper,
    meta: {
      chara_id: Number(info.chara_id || 0),
      card_id: Number(info.card_id || 0),
      running_style: styleId,
      running_style_cn: STRATEGY_CN[styleId] || '',
      rank: info.rank ?? info.rank_score ?? undefined,
      rank_score: Number(info.rank_score || 0) || undefined,
      skill_ids_unknown: missing,
    },
  };
}

/* ---------- 业务 ---------- */

async function connected(account, session) {
  // 会话细节（确定性 SID / start_session / 每步落盘）统一交给 _session.mjs
  const client = await connect({ log: (m) => console.log(m) });
  return client;
}

const CANDIDATE_ENDPOINTS = [
  ['friend/search', (id) => ({ friend_viewer_id: Number(id) })],
  ['practice_race/index', () => ({})],
  ['practice_race/partner/search', (id) => ({ partner_id: Number(id) })],
  ['practice_race/search_partner', (id) => ({ partner_id: Number(id) })],
  ['practice_partner/search', (id) => ({ partner_id: Number(id) })],
  ['friend/practice_partner', (id) => ({ friend_viewer_id: Number(id) })],
];

async function fetchPartner(id, opt) {
  const account = readJson(ACCOUNT);
  if (!account?.uid) throw new Error('还没登录，先跑 login --phone');

  const client = await connected(account, account.session);
  console.log(`会话已建立：viewer_id=${client.viewerId}（这是你自己的账号）`);

  const data = await client.searchPlayer(id);
  const keys = Object.keys(data);
  console.log(`friend/search 返回字段：${keys.join(', ') || '(空)'}`);

  const partner =
    data.practice_partner_info ||
    data.practice_partner ||
    data.trained_chara ||
    null;

  if (!partner) {
    // 没拿到就先把结构打出来，别硬猜
    writeJson(path.join(OUT, `raw-${id}.json`), data);
    let extra = '';
    try {
      const idx = await client.practiceIndex();
      const ik = Object.keys(idx);
      writeJson(path.join(OUT, 'practice-index.json'), idx);
      extra = `\n练习赛入口返回：${ik.join(', ') || '(空)'}（已存 out/practice-index.json）`;
    } catch (e) {
      extra = `\n练习赛入口也读不到：${e.message}`;
    }
    throw new Error(
      `这个 ID 没返回练习搭档（friend/search 字段：${keys.join(',') || '空'}）。` +
        `原始响应已存 out/raw-${id}.json。${extra}\n` +
        `可以跑 probe ${id} 换接口试。`,
    );
  }

  let course = null;
  if (opt.course) {
    const { listCourses } = await import('../dist/sim.mjs');
    const c = listCourses().find((x) => x.id === Number(opt.course));
    if (!c) throw new Error(`赛道表里没有 ${opt.course}`);
    course = { distance: c.distance, surface: c.surface };
    console.log(`按赛道 ${opt.course}（${c.distance}m ${c.surface === 2 ? '泥地' : '草地'}）换算适性`);
  }
  const sim = toSimHorse(partner, course);

  writeJson(path.join(OUT, `partner-${id}.raw.json`), partner);
  writeJson(path.join(OUT, `partner-${id}.sim.json`), sim);

  console.log('');
  console.log(`马娘：${sim.name}`);
  console.log(`属性：速${sim.stats.speed} 耐${sim.stats.stamina} 力${sim.stats.power} 根${sim.stats.guts} 智${sim.stats.wisdom}`);
  console.log(`跑法：${sim.meta.running_style_cn}（${sim.strategy}）`);
  console.log(
    `适性：草${sim.proper.surface.turf} 泥${sim.proper.surface.dirt} ｜ ` +
      `短${sim.proper.distance.short} 英${sim.proper.distance.mile} 中${sim.proper.distance.middle} 长${sim.proper.distance.long} ｜ ` +
      `领${sim.proper.style.nige} 先${sim.proper.style.senko} 差${sim.proper.style.sashi} 追${sim.proper.style.oikomi}`,
  );
  console.log(`技能 ${sim.skills.length} 个：${sim.skills.map((s) => SKILL_NAMES[s]?.[0] || s).join('、')}`);
  if (sim.meta.skill_ids_unknown.length) {
    console.log(`（模拟器没有的技能 ID：${sim.meta.skill_ids_unknown.join(',')}——国服新技能，本地数据还没同步）`);
  }
  console.log('');
  console.log(`已保存：out/partner-${id}.sim.json`);
  return sim;
}

async function probe(id) {
  const account = readJson(ACCOUNT);
  if (!account?.uid) throw new Error('还没登录，先跑 login --phone');
  const client = await connected(account, account.session);
  console.log(`用自己的账号 ${client.viewerId} 探测，目标 ID ${id}\n`);
  for (const [ep, mk] of CANDIDATE_ENDPOINTS) {
    try {
      const r = await client.raw(ep, mk(id));
      const d = r?.data || {};
      console.log(`✔ ${ep} → ${Object.keys(d).join(',') || '空'}`);
      writeJson(path.join(OUT, `probe-${ep.replace(/\//g, '_')}.json`), r);
    } catch (e) {
      console.log(`✘ ${ep} → ${e.message}`);
      if (/状态未确认|重新登录/.test(e.message)) break;
    }
  }
}

async function main() {
  const a = args(process.argv.slice(2));
  const cmd = a._[0];

  if (cmd === 'login') {
    // 已经有 uid + access_key 的人可以跳过短信
    if (a.uid && a.key) {
      writeJson(ACCOUNT, {
        uid: String(a.uid),
        accessKey: String(a.key),
        saved_at: new Date().toISOString(),
      });
      console.log(`已保存凭据：uid=${a.uid}`);
      console.log('跑 whoami 验证能不能登录。');
      return;
    }
    if (a.phone) {
      const ch = await sendSmsCode(a.phone);
      writeJson(CHALLENGE, ch);
      console.log(`验证码已发到 ${ch.phone}，5 分钟内有效。`);
      console.log('收到后跑：node tools/partner.mjs login --otp 123456');
      return;
    }
    if (a.otp) {
      const ch = readJson(CHALLENGE);
      if (!ch) throw new Error('没有待验证的会话，先跑 login --phone');
      const cred = await loginWithOtp(ch, a.otp);
      writeJson(ACCOUNT, { ...cred, saved_at: new Date().toISOString() });
      fs.rmSync(CHALLENGE, { force: true });
      console.log(`登录成功：uid=${cred.uid}`);
      console.log('凭据已存 .uma/account.json。现在可以 fetch <搭档ID>。');
      return;
    }
    throw new Error('用法：login --phone 138xxxxxxxx 或 login --otp 123456');
  }

  if (cmd === 'fetch') {
    const id = a._[1];
    if (!id) throw new Error('用法：fetch <搭档ID>');
    await fetchPartner(id, a);
    return;
  }

  if (cmd === 'probe') {
    const id = a._[1];
    if (!id) throw new Error('用法：probe <搭档ID>');
    await probe(id);
    return;
  }

  if (cmd === 'whoami') {
    const account = readJson(ACCOUNT);
    if (!account?.uid) return console.log('未登录');
    const client = await connected(account, account.session);
    console.log(`uid=${client.user.uid} viewer_id=${client.viewerId}`);
    return;
  }

  console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0].replace(/^#![^\n]*\n/, ''));
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((e) => {
    console.error(`\n失败：${e.message}`);
    process.exit(1);
  });
}
