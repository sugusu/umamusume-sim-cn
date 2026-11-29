#!/usr/bin/env node
/**
 * 真实比赛：让游戏服务端自己跑
 *   practice_race/race_start  → race_scenario（真跑出来的过程）
 *   practice_race/race_end    → 收尾
 * 每匹马的名次/时间/着差/被挡帧数 全部来自服务端，不是本地仿真
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { connect } from './_session.mjs';
import { decodeScenario, EVENT_TYPE } from './scenario.mjs';
import { buildReplayData } from './replay-data.mjs';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/** 取数组众数；空数组返回 null。用于冲刺平台速度——平台是稳定值，均值会被技能脉冲拉高。 */
function modeNumber(arr) {
  if (!arr.length) return null;
  const m = new Map();
  for (const v of arr) m.set(v, (m.get(v) || 0) + 1);
  let best = null, bn = -1;
  for (const [k, n] of m) if (n > bn) { bn = n; best = k; }
  return best;
}
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..') + path.sep;
const INSTANCES = JSON.parse(fs.readFileSync(`${ROOT}data/race-instances.json`, 'utf8'));
/** 课程元数据（id → 距离/地面/赛场），由 tools/gen-courses.mjs 从模拟器课程表导出。
 *  不直接 import dist/sim.mjs：那个包会拖慢 web 服务启动，这里只要三个字段。 */
const COURSES = JSON.parse(fs.readFileSync(`${ROOT}data/courses.json`, 'utf8'));

/* 8 号段「自定义对战」通用补位池（2026-11-28 全量实测）
 *   来源：data/npcfill-8xx.json（tools/scan-8xx.mjs 断点续跑产物）
 *   实测：169 间全部能开房、全部补 NPC；9/12/16 人都补满，18 人一律 205。
 *   用途：练习房里挑不到补位房的赛道（中山 2000 等），按「距离 + 地面」落到这一族兜底。
 *    两条硬边界：
 *     1) 上限 16 人 —— 18 人场一律不用这一族；
 *     2) 游戏数据里没有赛场字段，只能保证「同距离同地面」，不能保证是用户点的那条赛道。
 *       同一距离/地面也可能有多间（每间对应一个固定赛场），这里固定取编号最小的那间，
 *       保证同一课程每次都跑同一条赛道（结果可复现），而不是随机跳。 */
export const CUSTOM_ROOM_MAX = 16;
/** 兜底房分两族：
 *  g1     = G1 房（皐月賞、有馬記念…共 35 间），一房固定一场，**赛场是确定的**
 *  custom = トレーナーズC（通用条件房，134 间），按「距离 + 地面」铺开，**赛场未知**
 *  两族合起来覆盖 28 种距离/地面组合，只有 2500m 泥地没有房。 */
const CUSTOM_POOL = new Map(); // "距离/地面" -> [{id,name,distance,ground,kind}...]
try {
  const raw = JSON.parse(fs.readFileSync(`${ROOT}data/npcfill-8xx.json`, 'utf8'));
  for (const r of Object.values(raw.rows || {})) {
    if (!r || !r.fill) continue; // 只收「实测开房成功且真的补了 NPC」的
    const k = `${r.distance}/${r.ground === 'TURF' ? 1 : 2}`;
    if (!CUSTOM_POOL.has(k)) CUSTOM_POOL.set(k, []);
    CUSTOM_POOL.get(k).push({
      id: r.id, name: r.name, distance: r.distance, ground: r.ground,
      kind: r.name === 'トレーナーズC' ? 'custom' : 'g1',
    });
  }
  for (const list of CUSTOM_POOL.values()) list.sort((a, b) => a.id - b.id);
} catch { /* 没有扫描结果就退化成旧行为，不影响正常使用 */ }

const courseMetaOf = (courseId) => COURSES.find((c) => Number(c.id) === Number(courseId));

/* G1 房的固定赛场（手工维护，只有这些确定）。トレーナーズC 没赛场字段，不在表里。
   作用：兜底时优先挑「赛场正好是用户选的那条」的房，挑不到再用同距离同地面的其它房。 */
let CUSTOM_VENUE = {};
try { CUSTOM_VENUE = JSON.parse(fs.readFileSync(`${ROOT}data/custom-venues.json`, 'utf8')); } catch { /* 没有就只按距离/地面挑 */ }

/* 赛事中文名：游戏里是日文原名，界面上不能出现日文，这里统一翻译。
   没收录的原样回退（不会因为漏一条就显示空白）。 */
const G1_CN = {
  'フェブラリーS': '二月锦标',
  '高松宮記念': '高松宫纪念',
  '大阪杯': '大阪杯',
  '桜花賞': '樱花赏',
  '皐月賞': '皋月赏',
  '天皇賞（春）': '天皇赏（春）',
  'NHKマイルカップ': 'NHK英里杯',
  'ヴィクトリアマイル': '维多利亚英里赛',
  'オークス': '橡树大赛',
  '日本ダービー': '日本德比',
  '安田記念': '安田纪念',
  '宝塚記念': '宝冢纪念',
  'スプリンターズS': '短途马锦标',
  '秋華賞': '秋华赏',
  '菊花賞': '菊花赏',
  '天皇賞（秋）': '天皇赏（秋）',
  'エリザベス女王杯': '伊丽莎白女王杯',
  'マイルCS': '英里冠军赛',
  'ジャパンC': '日本杯',
  'チャンピオンズC': '冠军杯',
  '阪神JF': '阪神JF',
  '朝日杯FS': '朝日杯未来锦标',
  '有馬記念': '有马纪念',
  'ホープフルS': '希望锦标',
  '帝王賞': '帝王赏',
  'ジャパンダートダービー': '日本泥地德比',
  'JBCレディスクラシック': 'JBC雌马经典赛',
  'JBCスプリント': 'JBC短途赛',
  'JBCクラシック': 'JBC经典赛',
  '東京大賞典': '东京大赏典',
  'トレーナーズC': '自定义房',
  '川崎記念': '川崎纪念',
  '全日本ジュニア優駿': '全日本少年优骏',
  'かしわ記念': '柏纪念',
  'マイルCS南部杯': '英里冠军赛南部杯',
  '凱旋門賞': '凯旋门赏',
};
export const raceNameCn = (jp) => G1_CN[jp] || jp;

/** 这条课程背后可用的兜底房（空数组 = 这条赛道没救，例如 2500m 泥地） */
export function customRoomsFor(courseId) {
  const meta = courseMetaOf(courseId);
  if (!meta) return [];
  return CUSTOM_POOL.get(`${meta.distance}/${meta.surface}`) || [];
}
export const customPoolSize = () => [...CUSTOM_POOL.values()].reduce((s, l) => s + l.length, 0);

/** G1 房清单：一房一场、赛场固定，界面上直接当房间选项列出来。
 *  只收「知道赛场 + 能在 courses 里对上一条赛道」的，对不上的宁可不出现在列表里。 */
export function g1RoomList() {
  const out = [];
  for (const p of [...CUSTOM_POOL.values()].flat()) {
    if (p.kind !== 'g1') continue;
    const track = Number(CUSTOM_VENUE[String(p.id)]) || 0;
    if (!track) continue;
    const surface = p.ground === 'TURF' ? 1 : 2;
    const course = COURSES.find(
      (c) => Number(c.track) === track && Number(c.distance) === Number(p.distance) && Number(c.surface) === surface,
    );
    if (!course) continue;
    out.push({
      instance: p.id,
      name: raceNameCn(p.name),
      track,
      distance: Number(p.distance),
      surface,
      courseId: Number(course.id),
    });
  }
  return out.sort((a, b) => a.instance - b.instance);
}

export const findG1Room = (id) => g1RoomList().find((r) => Number(r.instance) === Number(id)) || null;

/** 兜底房清单（给界面展示用）：这条赛道、这个人数各自能挑到哪几间 */
export function customRoomOptions(courseId, people = 9) {
  const want = Math.max(9, Math.min(18, Number(people) || 9));
  const meta = courseMetaOf(courseId);
  const okPeople = want <= CUSTOM_ROOM_MAX;
  const list = okPeople ? customRoomsFor(courseId) : [];
  return list.map((p) => ({
    id: p.id,
    name: raceNameCn(p.name),
    kind: p.kind,
    track: Number(CUSTOM_VENUE[String(p.id)]) || 0,   // 0 = 赛场未知（通用房都没有）
    trackHit: meta ? Number(CUSTOM_VENUE[String(p.id)]) === Number(meta.track) : false,
  }));
}

/** 8 号段房：同距离同地面、16 人以内、实测会补。挑不到返回 null。
 *  prefer 就是界面上那两个按钮：
 *    g1     = G1（默认）：优先挑赛场正好对上的G1 房，没有G1 房就用自定义房
 *    custom = 自定义：跳过G1 房直接用トレーナーズC；这一族没有房才退G1 房
 *  同一族里按编号最小取，保证同一课程每次跑同一条赛道（结果可复现），不会随机跳。 */
export function pickCustomInstance(courseId, people = 9, { prefer = 'g1' } = {}) {
  const want = Math.max(9, Math.min(18, Number(people) || 9));
  if (want > CUSTOM_ROOM_MAX) return null; // 18 人这一族坐不下，硬试只会 205
  const meta = courseMetaOf(courseId);
  const pool = customRoomsFor(courseId);
  if (!pool.length) return null;
  const g1 = pool.filter((p) => p.kind === 'g1');
  const cu = pool.filter((p) => p.kind === 'custom');
  const hit = (arr) => (meta ? arr.find((p) => Number(CUSTOM_VENUE[String(p.id)]) === Number(meta.track)) : null);
  let pick = null;
  let hitTrack = false;
  if (prefer === 'custom') {
    pick = cu[0] || hit(g1) || g1[0] || null;
    hitTrack = !!hit(g1) && !cu[0];
  } else {
    pick = hit(g1) || g1[0] || cu[0] || null;
    hitTrack = !!hit(g1);
  }
  if (!pick) return null;
  return {
    instance: pick.id,
    npc: 0,
    entry: CUSTOM_ROOM_MAX,
    custom: true,          // 标记：这一族没有 deck 号，补位能力看实测
    customName: raceNameCn(pick.name),
    roomKind: pick.kind,   // 'g1' = G1 房，'custom' = 通用房（トレーナーズC）
    customTrack: Number(CUSTOM_VENUE[String(pick.id)]) || 0, // 0 = 赛场未知
    customTrackHit: hitTrack,                                // 赛场是否正好命中
  };
}

/* 谁会被服务器补 NPC（2026-11-19 晚逐族实测，**别只看 npc≠0，也别只看 ≥1000**）：
 *   实测「会补」的 deck：1001、1002、1005、1006、1007、1103：会补
 *   实测「不补」的 deck：1008、1009、1010、1014、1015、2000、2001、2012、630xxx、101~501、0
 *    为什么以前看着像"都对"：`npc>=1000` 把 1008~1015、2000、630xxx 一网打尽，
 *      其中 2012（川崎 2100m）根本不补 → 勾了却"没有 NPC"，用户以为功能坏了。
 *   做法：白名单 + 运行期实测纠正（data/npcfill-probe.json 记 bad/good instance）。
 *   deck 1001~1007 是练习房常规阵容，补的人数 = 请求里的 entry_num（不是房型 entry）。 */

export const NPC_FILL_DECKS = new Set([1001, 1002, 1003, 1004, 1005, 1006, 1007, 1103]);

/** 运行期实测修正：{ good:[instance...], bad:[instance...] }（由 uma-web 维护） */
let PROBE = { good: new Set(), bad: new Set() };
export function setNpcProbe(p = {}) {
  PROBE = { good: new Set(p.good || []), bad: new Set(p.bad || []) };
}
export const npcProbe = () => ({ good: [...PROBE.good], bad: [...PROBE.bad] });

/** 赛道 → 可用 race_instance_id
 *  instance.entry 只是「这个房间最多坐几人」，实际人数由请求里的 entry_num 决定。
 *  npcFill=true 时优先挑「服务器真的会补 NPC」的赛程。
 */
export function pickInstance(courseId, people = 9, { npcFill = false, roomPrefer = 'g1' } = {}) {
  const want = Math.max(9, Math.min(18, Number(people) || 9));
  const list = INSTANCES[String(courseId)] || [];
  // 界面上点名要「自定义」房 → 直接用 8 号段的トレーナーズC，不掺练习房
  if (npcFill && roomPrefer === 'custom') {
    const uni = pickCustomInstance(courseId, want, { prefer: 'custom' });
    if (uni && uni.roomKind === 'custom') return uni;
  }
  let ok = list.filter((x) => x.entry >= want);
  if (!ok.length) {
    // 连座位都挑不到：勾了补位就走 8 号段，没勾就报错
    return npcFill ? pickCustomInstance(courseId, want, { prefer: roomPrefer }) : null;
  }
  if (npcFill) {
    const fillable = ok.filter(serverFillsNpc);
    if (fillable.length) ok = fillable;
    else {
      // 这间赛道的练习房一个都不补（中山 2000 这类）→ 落到 8 号段
      const uni = pickCustomInstance(courseId, want, { prefer: roomPrefer });
      if (uni) return uni;
    }
  }
  ok.sort((a, b) => {
    const s = (x) =>
      (npcFill ? serverFillsNpc(x) ? 0 : 1000 : x.date === 0 && x.npc === 0 ? 0 : 1000) +
      (x.entry - want) * 10;
    return s(a) - s(b) || a.instance - b.instance;
  });
  return ok[0];
}

/** 这个房型服务器会不会替我们把空位补成 NPC（白名单 + 实测覆盖） */
export function serverFillsNpc(inst) {
  if (inst?.custom) return true; // 8 号段：全量实测 169/169 都补，不按 deck 判
  const n = Number(inst?.instance);
  if (PROBE.bad.has(n)) return false;
  if (PROBE.good.has(n)) return true;
  return NPC_FILL_DECKS.has(Number(inst?.npc));
}

/** 这条赛道、这个人数，能不能靠服务器补 NPC。
 * 只有 deck ≥ 1000 的房型会补，而且房型本身要坐得下 people 匹。
 *  实测 105 条赛道里有 11 条完全没有这种房型（中山 2000m 就在里面），
 *  16 人只剩 37 条赛道可选、18 人只剩 17 条 —— 所以调用方必须处理"补不了"的情况，
 *  不能像以前那样静默退回「拿账号里的马凑」。 */
export function canNpcFill(courseId, people = 9, { roomPrefer = 'g1' } = {}) {
  const want = Math.max(9, Math.min(18, Number(people) || 9));
  const list = INSTANCES[String(courseId)] || [];
  if (list.some((x) => serverFillsNpc(x) && x.entry >= want)) return true;
  return !!pickCustomInstance(courseId, want, { prefer: roomPrefer }); // 兜底房
}

/** 列出能补 NPC 的赛道（供前端提前提示，不用等提交才报错） */
export function npcFillCourseIds(people = 9, { roomPrefer = 'g1' } = {}) {
  const want = Math.max(9, Math.min(18, Number(people) || 9));
  const ids = new Set(
    Object.keys(INSTANCES)
      .filter((cid) => INSTANCES[cid].some((x) => serverFillsNpc(x) && x.entry >= want))
      .map(Number),
  );
  // 练习房挑不到的，按「距离/地面」用 8 号段兜底（18 人这一族进不来）
  if (want <= CUSTOM_ROOM_MAX) {
    for (const c of COURSES) if (pickCustomInstance(c.id, want, { prefer: roomPrefer })) ids.add(Number(c.id));
  }
  return [...ids].sort((a, b) => a - b);
}

/** 这条赛道有几个练习房补位房（0 = 只能走兜底房，界面要提前说） */
export function practiceFillCount(courseId, people = 9) {
  const want = Math.max(9, Math.min(18, Number(people) || 9));
  return (INSTANCES[String(courseId)] || []).filter((x) => serverFillsNpc(x) && x.entry >= want).length;
}

/** 练习房本身就能补位的赛道（不依赖 8 号段兜底房，赛场一定正确） */
export function practiceFillCourseIds(people = 9) {
  const want = Math.max(9, Math.min(18, Number(people) || 9));
  return Object.keys(INSTANCES)
    .filter((cid) => INSTANCES[cid].some((x) => serverFillsNpc(x) && x.entry >= want))
    .map(Number)
    .sort((a, b) => a - b);
}

/** 这场就是开在「所选赛道」上的那些课程：练习房能跑，或者 8 号段里正好有赛场对得上的G1 房。
 *  界面上「本场 / 换场」这两个标记就靠它区分，别只按"有没有练习房"判。 */
export function sameTrackCourseIds(people = 9, { roomPrefer = 'g1' } = {}) {
  const want = Math.max(9, Math.min(18, Number(people) || 9));
  const ids = new Set(practiceFillCourseIds(want));
  if (roomPrefer !== 'custom' && want <= CUSTOM_ROOM_MAX) {
    for (const c of COURSES) {
      if (ids.has(Number(c.id))) continue;
      if (customRoomOptions(c.id, want).some((r) => r.trackHit)) ids.add(Number(c.id));
    }
  }
  return [...ids].sort((a, b) => a - b);
}

/* 同一马娘同场上限 = 5（practice_race/same_chara_num_max）。
   实测：同一张卡 5 匹 OK，第 6 匹 race_start 返 205。
    102 表示「参赛构成不合法」，不是同卡超限。常见成因：
   同一匹马被填了两次（练习搭档列表里同一个人同一匹马重复登记过）。 */
export const SAME_CHARA_MAX = 5;

/** 一匹马的唯一身份：服务端按「谁养的 + 他的第几匹」认，不看我们塞的 trained_chara_id。
 *  同一个人把同一匹马登记两次 → 两个 ID 其实是同一匹，同时上场 race_start 直接 102。 */
export const horseKeyOf = (e) =>
  `${e.ownerViewerId ?? e.owner_viewer_id ?? e.viewer_id ?? 0}/${e.ownerTrainedCharaId ?? e.owner_trained_chara_id ?? e.trained_chara_id ?? 0}`;

const charaKeyOf = (e) =>
  Math.floor(Number(e.cardId || e.card_id || e.charaId || 0) / 100) || 0;

/**
 * 补位：把 extras（自己号的马、已登记的练习搭档）填到 people 匹。
 * - 同一匹马只能上一次（同人同马重复登记会 102）
 * - 同一马娘最多 5 匹，超了服务端直接 205
 * - 优先补「还没上场过的马娘」，同一匹马娘要复用也是最后一次才轮到，
 *   否则 12 人场里会出现两张「大和赤骥」挨着站
 * 返回实际补进去的数量。
 */
export function padField(entries, extras, people, { sameMax = SAME_CHARA_MAX } = {}) {
  const cnt = new Map();
  const taken = new Set();
  for (const e of entries) {
    const k = charaKeyOf(e);
    if (k) cnt.set(k, (cnt.get(k) || 0) + 1);
    taken.add(horseKeyOf(e));
  }

  const left = [...extras];
  const before = entries.length;
  while (entries.length < people) {
    let pick = -1;
    let pickN = Infinity;
    for (let i = 0; i < left.length; i++) {
      const e = left[i];
      if (taken.has(horseKeyOf(e))) continue;
      const k = charaKeyOf(e);
      const n = k ? cnt.get(k) || 0 : 0;
      if (k && n >= sameMax) continue;
      if (n < pickN) { pickN = n; pick = i; }
    }
    if (pick < 0) break;
    const e = left.splice(pick, 1)[0];
    const k = charaKeyOf(e);
    if (k) cnt.set(k, (cnt.get(k) || 0) + 1);
    taken.add(horseKeyOf(e));
    entries.push({ ...e, isPartner: false, code: null });
  }
  return entries.length - before;
}

/** 搭档码 → { viewer_id, trained_chara_id, name, rank } */
export async function resolvePartner(c, code) {
  const r = await c.call('practice_race/get_partner_info', { partner_id: Number(code), register_time: '' });
  const d = r.data || {};
  const info = d.practice_partner_info;
  if (!info) throw new Error(`${code} 没有马匹数据`);
  return {
    code: String(code),
    viewer_id: info.viewer_id,
    trained_chara_id: info.trained_chara_id,
    owner: d.practice_partner_owner_info?.owner_name || '',
    card_id: info.card_id,
    rank: info.rank_score,
    running_style: info.running_style || 2,
  };
}

/** 跑一场：返回每匹马的完整成绩 */
export async function runOneReal(c, entries, opts) {
  const inst = opts.instance;
  const body = {
    race_instance_id: inst.instance,
    season: opts.season ?? 3,
    weather: opts.weather ?? 1,
    ground_condition: opts.ground ?? 1,
    race_time: 0,
    motivation: opts.motivation ?? 2,
    // 参赛人数：通常等于实际马数；探测/补位场景允许显式指定
    entry_num: opts.entryNum ?? entries.length,
    race_condition_preset_id: 0,
    entry_chara_array: entries.map((e, i) => ({
      viewer_id: e.viewer_id,
      trained_chara_id: e.trained_chara_id,
      running_style: e.running_style || 2,
      entry_id: i,
      use_type: e.useType ?? (e.isPartner ? 1 : 0),
    })),
  };

  let started = null;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      started = await c.call('practice_race/race_start', body);
      break;
    } catch (e) {
      if (attempt === 3) return { ok: false, error: `race_start rc=${e.resultCode}` };
      // 102 = 开房太密：越等越长，别死磕 900ms
      await sleep(1200 + attempt * 1200);
      try { await c.call('practice_race/race_end', { is_save: 0, overwrite_race_id: 0 }); } catch { /* noop */ }
      await sleep(400);
    }
  }
  const d = started.data || {};
  const info = d.race_result_info;
  if (!info?.race_scenario) {
    try { await c.call('practice_race/race_end', { is_save: 0, overwrite_race_id: 0 }); } catch { /* noop */ }
    return { ok: false, error: '没有 race_scenario' };
  }

  let sc;
  try {
    sc = decodeScenario(info.race_scenario);
  } catch (e) {
    sc = null;
  }

  // 收尾（不保存，不占存档位）
  try { await c.call('practice_race/race_end', { is_save: 0, overwrite_race_id: 0 }); } catch { /* noop */ }

  if (!sc) return { ok: false, error: 'scenario 解码失败' };

  /* 关键：race_scenario 里的马是按【闸位 frame_order】排的，不是按我们传的
     entry 顺序（也不是 race_horse_data_array 的顺序）。直接用 i 索引会让
     成绩/被挡/冲刺全部张冠李戴——2026-11-17 踩过：speed 1629 的马被算成第 6。
     对齐方式：把 data 数组按 frame_order 升序排，第 k 个就是 scenario 的第 k 匹。 */
  const raw = info.race_horse_data_array || [];
  const order = raw.length === sc.horseNum
    ? raw.map((h, i) => ({ arrIdx: i, frame: Number(h.frame_order) || 0 }))
        .sort((a, b) => a.frame - b.frame)
        .map((x) => x.arrIdx)
    : raw.map((_, i) => i);

  // 赛道距离：取全场所有马跑过的最大 distance（含冲线后惯性），比查表可靠
  let totalDist = 0;
  for (const f of sc.frames) for (const hf of f.horses) if (hf && hf.distance > totalDist) totalDist = hf.distance;

  const horses = order.map((arrIdx, si) => {
    const h = raw[arrIdx];
    const r = sc.results[si] || {};
    // 该马的逐帧数据（scenario 索引 si）
    let blockedFrames = 0;
    let lastHp = null;
    const tailSpeeds = [];      // 末段(≥85%路程、speed>1000 排除冲线后的占位 500)
    for (const f of sc.frames) {
      const hf = f.horses[si];
      if (!hf) continue;
      if (hf.blockFront >= 0) blockedFrames++;
      lastHp = hf.hp;
      // 平台速度：终盘实际维持的目标速度。取众数而非峰值——峰值是技能瞬时脉冲，
      // 平台才是引擎 targetSpeed(=lastSpurtSpeed 经体力方案挑选后的值)。
      // 实测该值对窗口 80/85/90% 不敏感(99~100% 一致)，和完赛时间 r=-0.97。
      if (hf.distance >= totalDist * 0.85 && hf.speed > 1000) tailSpeeds.push(hf.speed);
    }
    const platformSpeed = modeNumber(tailSpeeds);   // cm/s，null=样本不足
    /* 终盘冲刺：引擎在 results 里直给 lastSpurtDistance（开始冲刺的位置，米）。
       -1 = 引擎没判它进终盘冲刺；>0 = 进过。按场记，聚合算「几成场次冲过」。
       这比旧的 HP=0 帧占比靠谱：HP 归零但根性顶住照样冲刺，两者不是一回事。 */
    const spurted = Number.isFinite(r.lastSpurtDistance) && r.lastSpurtDistance > 0;
    // 该马发动的技能（事件里的马序号同样是 scenario 索引）
    const skills = sc.events.filter((e) => e.type === 3 && e.params[0] === si).map((e) => ({
      t: Number(e.frameTime.toFixed(2)),
      skillId: e.params[1],
    }));
    /* 追比 / 温存：引擎在 scenario 事件流里直给，params[0] 是 scenario 索引 si。
       追比 = 同位竞争（追い比べ），只在最终直线触发（比赛进度 80%~97%）。
       事件类型实测分成三个不同机制，不能混为一谈：
         4 COMPETE_TOP         序盘（8%~24%）的竞争目标识别
         8 COMPETE_BEFORE_SPURT 中盘（36%~62%）取位竞争，不是追比
         5 COMPETE_FIGHT       终盘（80%~97%）同位竞争 = 追比（wiki 追比技能条件 compete_fight_count>0）
       所以「追比率」只数 type5；type4/type8 不再混入参与率口径。
       9 STAMINA_KEEP = 进入持久力温存；6 RELEASE_CONSERVE_POWER = 靠回体脱离温存。*/
    let competeFight = 0;
    let competeTop = 0;
    let competeBeforeSpurt = 0;
    let conserve = 0;
    let conserveRelease = 0;
    for (const e of sc.events) {
      if (e.params?.[0] !== si) continue;
      if (e.type === 5) competeFight += 1;
      else if (e.type === 4) competeTop += 1;
      else if (e.type === 8) competeBeforeSpurt += 1;
      else if (e.type === 9) conserve += 1;
      else if (e.type === 6) conserveRelease += 1;
    }
    return {
      idx: arrIdx,
      code: entries[arrIdx]?.code || null,
      name: entries[arrIdx]?.name || `${h.card_id}`,
      owner: entries[arrIdx]?.owner || h.trainer_name,
      trained_chara_id: h.trained_chara_id,
      npc: !entries[arrIdx],   // 服务器补的 NPC（不在我们提交的名单里）
      trainedCharaMatch: h.trained_chara_id === entries[arrIdx]?.trained_chara_id,
      frameOrder: h.frame_order,
      speed: h.speed,
      stamina: h.stamina,
      pow: h.pow,
      guts: h.guts,
      wiz: h.wiz,
      /* 人気（赛前人气顺位）：服务端 race_start 直给，不用自己算。
         不是按粉丝数排——由面板属性综合决定（速耐力接近时智力>根性），粉丝数只是相关量。
         popularity=1..N；fan_count 是养成粉丝数。popularity_mark_rank_array 三个值的
         口径没查到权威定义，先不碰。 */
      popularity: Number(h.popularity) || null,
      fanCount: Number(h.fan_count) || 0,
      // 五项合计＝我们对 NPC 的「评分」口径（服务端只给属性，没有官方评价点字段）
      score: [h.speed, h.stamina, h.pow, h.guts, h.wiz].reduce((a, b) => a + (Number(b) || 0), 0),
      rank: (r.finishOrder ?? 0) + 1,          // 服务端是 0 基，+1
      finishTime: r.finishTime ?? null,
      diff: r.finishDiff ?? null,
      startDelay: r.startDelay ?? null,
      runningStyle: r.runningStyle ?? h.running_style,
      lastSpurtDistance: r.lastSpurtDistance ?? null,
      spurted,                    // 是否进入过终盘冲刺（引擎判定）
      platformSpeed,              // 冲刺平台速度 cm/s（末段速度众数），null=样本不足
      defeat: r.defeat ?? 0,
      blockedRate: sc.frames.length ? +(blockedFrames / sc.frames.length * 100).toFixed(1) : null,
      // 追比（终盘同位竞争）/ 温存：scenario 事件直给，场计数供聚合算「率」
      compete: {
        fight: competeFight,           // 终盘追比（同位竞争）——唯一计入追比率的口径
        top: competeTop,               // 序盘竞争目标识别（非追比，仅调试留档）
        beforeSpurt: competeBeforeSpurt, // 中盘取位竞争（非追比，仅调试留档）
      },
      conserve: { keep: conserve, release: conserveRelease }, // 进入温存 / 回体脱离温存
      endHp: lastHp,
      skillCount: (h.skill_array || []).length,
      skillFired: skills.length,
      // 这一场发动了哪些技能。按场去重：有些技能一场能触发好几次，
      // 不去重会算出「190% 发动率」这种鬼东西；发动率指的是「几成场次发动过」
      skillIds: [...new Set(skills.map((s) => s.skillId))],
      // 这匹马这一场一共带了哪些技能（含一次都没发动的）。前端下拉要显示「带了但没发动」，
      // 只有 skillCount 一个数字看不出是哪个技能死了
      skillIdsAll: [
        ...new Set(
          (h.skill_array || [])
            .map((s) => Number(s?.skill_id ?? s))
            .filter((x) => Number.isFinite(x) && x > 0),
        ),
      ],
    };
  });

  /* 回放数据（只有调用方明确要时才构造：一次跑 100 场默认只留第 1 场）。
      帧里的马按 scenario 索引 si 排（= frame_order 升序），不是 entries 顺序，
     所以 horses 也按 order[] 重排，做到「frames[k].h[i] ↔ horses[i]」直接对齐。 */
  let replay = null;
  if (opts.replay) {
    try {
      replay = buildReplayData({
        sc,
        order,
        raw,
        entries,
        courseId: opts.courseId,
        cond: { weather: opts.weather, ground: opts.ground, season: opts.season },
      });
      // 兼容老字段：渲染器用 course/events/f，旧曲线播放器用 ev
      replay.ev = sc.events
        .filter((e) => e.type === 3)
        .map((e) => ({ t: +e.frameTime.toFixed(2), si: e.params[0], id: e.params[1] }));
    } catch (e) {
      // 回放数据坏了不能连累这场成绩：记一笔，当没录
      console.log('[replay] 构造失败', e?.message);
      replay = null;
    }
  }

  return {
    ok: true,
    seed: info.random_seed,
    frames: sc.frameCount,
    horses: horses.sort((a, b) => a.rank - b.rank),
    npcStats: summarizeNpc(horses),
    replay,
  };
}

/* NPC 补位统计（每场一份）：各跑法人数 + 评分（五项合计）的平均/最高/最低。
    NPC 阵容每场都重抽，「各场」统计互不相同，不能把多场混成一个阵容。 */
export const STYLE_CN = { 1: '逃', 2: '先', 3: '差', 4: '追' };

export function summarizeNpc(horses) {
  const npc = (horses || []).filter((h) => h.npc);
  if (!npc.length) return null;
  const byStyle = { 逃: 0, 先: 0, 差: 0, 追: 0 };
  const scores = [];
  for (const h of npc) {
    const s = Number(h.runningStyle) || 0;
    if (STYLE_CN[s]) byStyle[STYLE_CN[s]]++;
    if (Number(h.score) > 0) scores.push(Number(h.score));
  }
  const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
  return {
    count: npc.length,
    byStyle,
    avg: +avg.toFixed(1),
    max: scores.length ? Math.max(...scores) : 0,
    min: scores.length ? Math.min(...scores) : 0,
    scores,
  };
}

/* ───────── CLI ───────── */
if (process.argv[1]?.endsWith('real-race.mjs')) {
  const args = process.argv.slice(2);
  const codes = args.filter((a) => /^\d{6,}$/.test(a));
  const racesArg = args.find((a) => a.startsWith('--races='));
  const courseArg = args.find((a) => a.startsWith('--course='));
  const RACES = racesArg ? Number(racesArg.split('=')[1]) : 10;
  const COURSE = courseArg ? Number(courseArg.split('=')[1]) : 10606;

  const inst = pickInstance(COURSE, 9);
  console.log('赛道 course_id=' + COURSE, '→ 赛事实例', inst?.instance, `(${inst?.entry} 匹)`);
  if (!inst) process.exit(1);

  const c = await connect({ log: () => {} });

  // 解析搭档
  const partners = [];
  for (const code of codes) {
    try {
      const p = await resolvePartner(c, code);
      partners.push({ ...p, isPartner: true, name: `${p.card_id}号[${p.owner}]` });
      console.log(`  搭档 ${code} → viewer ${p.viewer_id} chara ${p.trained_chara_id} 评${p.rank}`);
    } catch (e) {
      console.log(`  搭档 ${code} 失败: ${e.message}`);
    }
    await sleep(350);
  }

  // 用自己号里的马补齐到 9
  const load = await c.call('load/index', {});
  const me = load.data.user_info.viewer_id;
  const mine = (load.data.trained_chara || []).map((h) => ({
    viewer_id: me,
    trained_chara_id: h.trained_chara_id,
    running_style: h.running_style || 2,
    isPartner: false,
    name: `${h.card_id}号[自己]`,
    owner: '自己',
    code: null,
  }));
  const entries = [...partners];
  for (const m of mine) {
    if (entries.length >= 9) break;
    entries.push(m);
  }
  console.log(`\n出场 ${entries.length} 匹：` + entries.map((e) => e.name).join(' / '));

  const agg = new Map();
  let okCount = 0;
  for (let i = 0; i < RACES; i++) {
    const r = await runOneReal(c, entries, { instance: inst });
    if (!r.ok) {
      console.log(`  第 ${i + 1} 场失败: ${r.error}`);
      await sleep(600);
      continue;
    }
    okCount++;
    for (const h of r.horses) {
      const a = agg.get(h.idx) || { name: h.name, wins: 0, top3: 0, times: [], ranks: [], badStart: 0, compete: 0, conserve: 0, spurt: 0, platform: [] };
      if (h.rank === 1) a.wins++;
      if (h.rank <= 3) a.top3++;
      a.times.push(h.finishTime);
      a.ranks.push(h.rank);
      if (Number(h.startDelay) > 0.08) a.badStart++;
      if (h.compete?.fight > 0) a.compete += 1;
      if (h.conserve?.keep > 0) a.conserve += 1;
      if (h.spurted) a.spurt += 1;
      if (Number.isFinite(h.platformSpeed)) a.platform.push(h.platformSpeed);
      agg.set(h.idx, a);
    }
    if (i === 0) {
      console.log('\n第一场实况（服务端真跑）:');
      for (const h of r.horses) {
        console.log(`  ${String(h.rank).padStart(2)}名 ${h.name.padEnd(16)} ${h.finishTime?.toFixed(2)}s 差${h.diff?.toFixed(2)} 闸${h.frameOrder} 终盘${h.spurted ? '冲' : '—'} 被挡${h.blockedRate}% 追比${h.compete?.fight || 0} 温存${h.conserve?.keep || 0}${Number(h.startDelay) > 0.08 ? ' 起跑失误(' + Number(h.startDelay).toFixed(3) + 's)' : ''} 技能${h.skillFired}/${h.skillCount}`);
      }
    }
    await sleep(750);
  }

  console.log(`\n=== ${okCount}/${RACES} 场真实比赛汇总 ===`);
  const rows = [...agg.values()].map((a) => ({
    ...a,
    winRate: +(a.wins / okCount * 100).toFixed(1),
    top3Rate: +(a.top3 / okCount * 100).toFixed(1),
    avgRank: +(a.ranks.reduce((x, y) => x + y, 0) / a.ranks.length).toFixed(2),
    badStartRate: +(a.badStart / okCount * 100).toFixed(1),
    competeRate: +(a.compete / okCount * 100).toFixed(1),
    conserveRate: +(a.conserve / okCount * 100).toFixed(1),
    spurtRate: +(a.spurt / okCount * 100).toFixed(1),
    platformSpeed: a.platform.length ? +(a.platform.reduce((x, y) => x + y, 0) / a.platform.length / 100).toFixed(2) : null, // 冲刺平台速度 m/s（均值）
    best: Math.min(...a.times),
    avg: +(a.times.reduce((x, y) => x + y, 0) / a.times.length).toFixed(2),
  })).sort((x, y) => y.winRate - x.winRate || x.avgRank - y.avgRank);
  for (const r of rows) {
    console.log(`  ${r.name.padEnd(16)} 胜${String(r.winRate).padStart(5)}% 前三${String(r.top3Rate).padStart(5)}% 均名次${String(r.avgRank).padStart(5)} 出迟${String(r.badStartRate).padStart(5)}% 终盘${String(r.spurtRate).padStart(5)}% 冲刺速度${String(r.platformSpeed ?? '-').padStart(5)}m/s 追比${String(r.competeRate).padStart(5)}% 温存${String(r.conserveRate).padStart(5)}% 最好${r.best.toFixed(2)}s 平均${r.avg.toFixed(2)}s`);
  }
}
