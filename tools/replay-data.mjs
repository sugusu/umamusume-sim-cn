#!/usr/bin/env node
/**
 * 回放数据：把一场 race_scenario 压成前端渲染用的小 JSON
 *
 * 结构与 _tmp/proto-data.json 完全一致（proto 渲染器直接吃）：
 *   course  { id, distance, turn, laneMax, surface, weather, ground, season, segs[] }
 *   horses  [{ i, name, outfit, cardId, charaId, style, rank, frame, npc, owner, rankScore }]
 *   results [{ order, time, diff, style, delay }]        —— 按 scenario 索引 si 排
 *   events  [{ t, type, params }]
 *   skills  { 技能id: 名字 }
 *   t       [秒]                                          —— 184 帧
 *   f       [[距离, 横向车道, 速度, 体力, 被挡]]
 *
 * ⚠️ 帧里的马按 scenario 索引（= 闸位 frame_order 升序）排，horses[i] 与 f[k][i] 直接对齐。
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));

let _courses = null;
let _skillNames = null;
let _umas = null;

function courses() {
  if (!_courses) {
    try {
      _courses = JSON.parse(fs.readFileSync(path.join(ROOT, 'vendor/data/course_data.json'), 'utf8'));
    } catch {
      _courses = {};
    }
  }
  return _courses;
}

function skillNames() {
  if (!_skillNames) {
    // ⭐ 和结果页「技能发动率」用同一份中文表（data/skillnames.json）。
    // vendor 那份是日文原名 + 英文名，之前直接取它的 [0]，回放里就冒出「左回り◎」这类日文。
    // vendor 只作为兜底：中文表没有的新技能才用日文名，至少不是一串数字。
    const load = (rel) => {
      try {
        return JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
      } catch {
        return {};
      }
    };
    _skillNames = { ...load('vendor/data/skillnames.json'), ...load('data/skillnames.json') };
  }
  return _skillNames;
}

/** 直道 + 弯道按起点拼成段序列（渲染器只认 t:'S'|'C' 与 len） */
export function courseSegs(courseId, distance) {
  const c = courses()[String(courseId)];
  if (!c) return [{ t: 'S', len: Number(distance) || 2000 }];
  const segs = [
    ...(c.straights || []).map((s) => ({ t: 'S', a: s.start, b: s.end })),
    ...(c.corners || []).map((s) => ({ t: 'C', a: s.start, b: s.start + s.length })),
  ].sort((x, y) => x.a - y.a);
  if (!segs.length) return [{ t: 'S', len: Number(distance) || 2000 }];
  return segs.map((s) => ({ t: s.t, len: Math.max(1, s.b - s.a) }));
}

export function courseMeta(courseId, distance, surface) {
  const c = courses()[String(courseId)] || {};
  return {
    id: Number(courseId) || 0,
    distance: Number(distance) || Number(c.distance) || 2000,
    turn: Number(c.turn) || 1,
    laneMax: Number(c.laneMax) || 13500,
    surface: Number(c.surface) || Number(surface) || 1,
    segs: courseSegs(courseId, distance),
  };
}

/** "小栗帽[オグリキャップ]" → { name:"小栗帽", outfit:"[オグリキャップ]" } */
function splitOutfit(raw) {
  const s = String(raw || '');
  const m = /^(.*?)(\[[^\]]*\])?$/.exec(s);
  return { name: (m && m[1]) || s, outfit: (m && m[2]) || '' };
}

function skillNameOf(id) {
  const rec = skillNames()[String(id)];
  if (!rec) return String(id);
  return Array.isArray(rec) ? rec[0] : String(rec);
}

/* 马娘名表（data/umas.json：{ charaId: { name:[中文名], outfits:{ cardId: "[服装]" } } }）
   服务器补的 NPC 没有 entry，但 raw 里照样带 chara_id / card_id，能翻出它是谁。
   之前统一叫 NPC1/NPC2，回放里十匹一模一样的"NPC3"，谁是谁全看不出来。 */
function umas() {
  if (!_umas) {
    try {
      _umas = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/umas.json'), 'utf8'));
    } catch {
      _umas = {};
    }
  }
  return _umas;
}

function umaNameOf(cardId, charaId) {
  const cid = String(cardId || 0);
  const ch = String(charaId || Math.floor(Number(cardId) / 100));
  const base = umas()[ch] || umas()[cid.slice(0, 4)];
  const nm = base?.name?.[0] || '';
  const of = String(base?.outfits?.[cid] || '').replace(/^\[|\]$/g, '');
  return { name: nm, outfit: of ? `[${of}]` : '' };
}

/**
 * @param {object} p
 * @param {object} p.sc          decodeScenario 的结果
 * @param {number[]} p.order     si → raw 数组下标
 * @param {Array} p.raw          race_horse_data_array
 * @param {Array} p.entries      我们提交的马（服务端补的 NPC 没有 entry）
 * @param {number} p.courseId
 * @param {object} p.cond        { weather, ground, season }
 */
export function buildReplayData({ sc, order, raw, entries, courseId, courseDistance, courseSurface, cond }) {
  const course = {
    ...courseMeta(courseId, courseDistance, courseSurface),
    weather: Number(cond?.weather) || 1,
    ground: Number(cond?.ground) || 1,
    season: Number(cond?.season) || 1,
  };

  let npcSeq = 0;
  const horses = order.map((arrIdx, si) => {
    const h = raw[arrIdx] || {};
    const e = entries[arrIdx];
    const r = sc.results[si] || {};
    const startDelay = Number(r.startDelay) || 0;
    // 追比 / 温存：scenario 事件直给，params[0] 是 scenario 索引 si
    // 追比只数 COMPETE_FIGHT(5)（终盘同位竞争）；type4 序盘、type8 中盘取位不算
    const evThis = (sc.events || []).filter((ev) => ev.params?.[0] === si);
    const competeFight = evThis.filter((ev) => ev.type === 5).length;
    const conserveKeep = evThis.filter((ev) => ev.type === 9).length;
    const cardId = Number(e?.cardId || h.card_id || 0);
    const charaId = Math.floor(cardId / 100) || Number(h.chara_id) || 0;
    const rankScore = Number(e?.rankScore || 0);
    if (!e) npcSeq++;
    // 我们自己提交的马用 entry 里的名字（带服装）；服务器补的 NPC 用马娘表翻真名，
    // 翻不出来才退回 NPC1/NPC2 编号，别让整场都是「NPC3」认不出是谁。
    const rawName = e?.name || '';
    let nm;
    if (rawName) nm = splitOutfit(rawName);
    else {
      // 服务器补的 NPC 在 race_horse_data_array 里 card_id=0 / chara_id=1，没有任何身份信息，
      // 名字表也翻不出来。用闸位号命名，和画面上的闸位徽章对得上（NPC4 = 4 号闸）。
      const g = umaNameOf(cardId, charaId);
      nm = g.name ? { name: g.name, outfit: g.outfit }
        : { name: `NPC${Number(h.frame_order) || si + 1}`, outfit: '' };
    }
    return {
      i: si,
      name: nm.name,
      outfit: nm.outfit,
      cardId,
      charaId,
      style: Number(h.running_style) || 2,
      rank: (Number(r.finishOrder) || 0) + 1,
      frame: Number(h.frame_order) || si + 1,
      npc: !e,
      code: e?.code || null,
      // 出迟：服务端起跑延迟秒数，>0.08 判起跑失误（同内核 is_badstart 口径）
      startDelay: +startDelay.toFixed(3),
      badStart: startDelay > 0.08,
      // 追比 / 温存：事件次数，回放渲染据此高亮与汇总
      compete: competeFight,        // 终盘追比（COMPETE_FIGHT，仅终盘段）
      conserve: conserveKeep,       // 进入持久力温存（STAMINA_KEEP）
      // 服务器补的 NPC 没有马主，别把 trainer_name 里那串数字当人名显示
      owner: e ? String(e.owner || '') : '',
      rankScore,
      isPartner: !!e?.isPartner,
      // 五项合计：服务端补的 NPC 没有官方评价点，用属性合计当"强度"参考
      score:
        rankScore ||
        [h.speed, h.stamina, h.pow, h.guts, h.wiz].reduce((a, b) => a + (Number(b) || 0), 0),
    };
  });

  // 只保留这一场真正发动过的技能名（表很小，别把 2284 条全塞进去）
  const skills = {};
  for (const e of sc.events || []) {
    if (e.type !== 3) continue;
    const id = String(e.params?.[1] ?? '');
    if (!id || skills[id]) continue;
    skills[id] = skillNameOf(id);
  }

  const t = sc.frames.map((f) => +f.time.toFixed(2));
  const f = sc.frames.map((fr) =>
    fr.horses.map((h) => [
      Math.round(h.distance * 10) / 10,
      Math.round(h.lane),
      Math.round(h.speed),
      Math.round(h.hp),
      h.blockFront >= 0 ? 1 : 0,
    ]),
  );

  return {
    v: 1,
    course,
    horses,
    results: (sc.results || []).map((r) => ({
      order: Number(r.finishOrder) || 0,
      time: +(Number(r.finishTime) || 0).toFixed(3),
      diff: +(Number(r.finishDiff) || 0).toFixed(3),
      style: Number(r.runningStyle) || 0,
      delay: +(Number(r.startDelay) || 0).toFixed(3),
    })),
    events: (sc.events || []).map((e) => ({
      t: +Number(e.frameTime || 0).toFixed(2),
      type: e.type,
      params: e.params,
    })),
    skills,
    t,
    f,
  };
}
