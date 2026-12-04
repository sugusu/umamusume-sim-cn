/**
 * 简中服赛马娘模拟跑 —— 入口
 *
 * 物理与技能判定来自 uma-skill-tools（alpha123 / pecan，GPL-3.0），
 * 赛道、技能、马娘数据来自 mikumifa/uma-tools 的简中服版本。
 *
 * 说明：内核是「单匹马 + 一个虚拟领跑者」的模型，不模拟变道、堵车、视野。
 * 同场名次由各匹按自己的跑法跑完整程后的成绩决定，位置条件技能
 * 由 order(start,end) 声明的假定位次驱动。
 */

import { CourseHelpers } from "../vendor/CourseData";
import { RaceSolver, Perspective } from "../vendor/RaceSolver";
import { RaceSolverBuilder } from "../vendor/RaceSolverBuilder";

export type StrategyId = "NIGE" | "SENKOU" | "SASHI" | "OIKOMI" | "OONIGE";

/* 容错：界面上习惯写 nige/senko/sashi/oikomi，统一转成内核认的写法 */
export function normStrategy(s: string): StrategyId {
  const k = String(s || "").trim().toUpperCase();
  if (k === "SENKO" || k === "SENKOU") return "SENKOU";
  if (k === "SASI" || k === "SASHI") return "SASHI";
  if (k === "OIKOMI") return "OIKOMI";
  if (k === "OONIGE") return "OONIGE";
  return "NIGE";
}

export interface UmaInput {
  name: string;
  speed: number;
  stamina: number;
  power: number;
  guts: number;
  wisdom: number;
  strategy: StrategyId;
  aptDistance: string;
  aptSurface: string;
  aptStrategy: string;
  skills: string[];
}

export interface SimConfig {
  courseId: number;
  ground: string;
  weather: string;
  season: string;
  mood: number;
  samples: number;
  seed?: number;
  /** 位置损耗补正：把各跑法绕外圈多跑的路程折成时间。默认关闭，纯内核。 */
  laneLoss?: boolean;
  umas: UmaInput[];
}

export interface UmaStat {
  name: string;
  winRate: number;
  top3Rate: number;
  avgRank: number;
  bestRank: number;
  worstRank: number;
  avgTime: number;
  bestTime: number;
  avgMargin: number;
  hpEmptyRate: number;
  avgHpLeft: number;
  avgTopSpeed: number;
  avgSpurtSpeed: number;
  avgSpurtAvg: number;
  skillRates: { id: string; rate: number; count: number }[];
  speedCurve: number[];
  hpCurve: number[];
}

export interface SimResult {
  courseId: number;
  distance: number;
  races: { times: number[]; ranks: number[] }[];
  umas: UmaStat[];
  elapsedMs: number;
}

const DT = 1 / 60;

/* 各跑法在整场里平均多跑的路程（比例）。
   差し/追込要从外侧绕出来，逃げ走最内。这个是经验补正值，不是内核算出来的，
   所以默认不用，需要的人自己开。 */
const LANE_LOSS: Record<string, number> = {
  NIGE: 0,
  OONIGE: 0,
  SENKOU: 0.0016,
  SASHI: 0.0036,
  OIKOMI: 0.0052,
};
const CHECKPOINT = 100; // 每 100 米记一个点
const MAX_TIME = 600;

/* 各跑法在 N 匹马里的假定位次区间（用于 order_rate 类技能条件）
 *
 * 下界/上界最后都要再 clamp 到 [1, n]：少于 4 匹马时，差的「2~4 名」这种区间
 * 会整个掉到 n 外面，内核越界直接断言失败。之前只跑 8~9 匹，所以一直没暴露。
 */
function orderRange(strategy: StrategyId, n: number): [number, number] {
  const r = (f: number) => Math.max(1, Math.min(n, Math.round(n * f)));
  let lo: number;
  let hi: number;
  switch (strategy) {
    case "NIGE":
    case "OONIGE":
      lo = 1;
      hi = Math.max(2, r(0.18));
      break;
    case "SENKOU":
      lo = Math.max(1, r(0.15));
      hi = Math.max(3, r(0.4));
      break;
    case "SASHI":
      lo = Math.max(2, r(0.35));
      hi = Math.max(4, r(0.72));
      break;
    default:
      lo = Math.max(3, r(0.6));
      hi = n;
  }
  lo = Math.max(1, Math.min(n, lo));
  hi = Math.max(lo, Math.min(n, hi));
  return [lo, hi];
}

interface RunOut {
  time: number;
  hpEmpty: boolean;
  hpLeft: number;
  topSpeed: number;
  spurtSpeed: number;
  spurtAvg: number;
  activated: Set<string>;
  speedCurve: number[];
  hpCurve: number[];
}

function runOne(
  cfg: SimConfig,
  u: UmaInput,
  course: any,
  n: number,
  seed: number,
): RunOut {
  const builder = new RaceSolverBuilder(1)
    .seed(seed)
    .course(cfg.courseId)
    .mood(cfg.mood)
    .ground(cfg.ground)
    .weather(cfg.weather)
    .season(cfg.season)
    .numUmas(n)
    .order(...orderRange(normStrategy(u.strategy), n))
    .horse({
      speed: u.speed,
      stamina: u.stamina,
      power: u.power,
      guts: u.guts,
      wisdom: u.wisdom,
      strategy: normStrategy(u.strategy),
      distanceAptitude: u.aptDistance,
      surfaceAptitude: u.aptSurface,
      strategyAptitude: u.aptStrategy,
    });

  const activated = new Set<string>();
  builder.onSkillActivate((_st: RaceSolver, id: string) => {
    if (id !== "kakari" && !id.startsWith("downhill")) activated.add(id);
  });

  for (const sid of u.skills) {
    if (!sid) continue;
    try {
      builder.addSkill(String(sid), Perspective.Self);
    } catch {
      /* 不认识的技能 id 直接跳过 */
    }
  }

  const strat = normStrategy(u.strategy);
  if (strat !== "NIGE" && strat !== "OONIGE") builder.useDefaultPacer();

  const solver: RaceSolver = builder.build().next().value;

  const dist = course.distance;
  const speedCurve: number[] = [];
  const hpCurve: number[] = [];
  let nextMark = 0;
  let hpEmpty = false;
  let topSpeed = 0;
  let spurtSpeed = 0;
  let spurtSum = 0;
  let spurtN = 0;
  let t = 0;
  let k = 0;

  while (solver.pos < dist && t < MAX_TIME) {
    solver.step(DT);
    t += DT;
    k++;
    const spd = solver.currentSpeed;
    if (spd > topSpeed) topSpeed = spd;
    const remaining = dist - solver.pos;
    if (remaining <= dist / 3) {
      if (spd > spurtSpeed) spurtSpeed = spd;
      spurtSum += spd;
      spurtN++;
    }
    const hp = (solver.hp as any).hp;
    if (hp <= 0) hpEmpty = true;

    while (solver.pos >= nextMark && nextMark <= dist) {
      speedCurve.push(+spd.toFixed(3));
      hpCurve.push(Math.max(0, Math.round(hp)));
      nextMark += CHECKPOINT;
    }
  }

  // 用当前速度把越过终点的那一点点插值回来
  const over = Math.max(0, solver.pos - dist);
  let time = t - over / Math.max(0.5, solver.currentSpeed);

  if (cfg.laneLoss) {
    const avg = dist / Math.max(1e-3, time);
    time += (dist * (LANE_LOSS[normStrategy(u.strategy)] || 0)) / avg;
  }

  return {
    time,
    hpEmpty,
    hpLeft: Math.max(0, (solver.hp as any).hp),
    topSpeed,
    spurtSpeed,
    spurtAvg: spurtN ? spurtSum / spurtN : 0,
    activated,
    speedCurve,
    hpCurve,
  };
}

export function runSim(cfg: SimConfig): SimResult {
  const started = Date.now();
  const course = CourseHelpers.getCourse(cfg.courseId);
  const n = cfg.umas.length;
  const N = Math.max(1, cfg.samples);
  const baseSeed = (cfg.seed ?? Math.floor(Math.random() * 1e9)) >>> 0;

  const races: { times: number[]; ranks: number[] }[] = [];
  const acc = cfg.umas.map(() => ({
    wins: 0,
    top3: 0,
    rankSum: 0,
    best: 999,
    worst: 0,
    timeSum: 0,
    bestTime: 1e9,
    marginSum: 0,
    hpEmpty: 0,
    hpLeftSum: 0,
    topSum: 0,
    spurtSum: 0,
    spurtAvgSum: 0,
    skillHits: new Map<string, number>(),
    speedCurve: [] as number[],
    hpCurve: [] as number[],
  }));

  for (let s = 0; s < N; s++) {
    const outs: RunOut[] = [];
    for (let i = 0; i < n; i++) {
      // 每匹马、每一场都用不同种子，避免同种子下技能发动点完全同步
      const seed = (baseSeed + s * 7919 + i * 104729) >>> 0;
      outs.push(runOne(cfg, cfg.umas[i], course, n, seed));
    }
    const order = outs.map((o, i) => ({ i, t: o.time })).sort((a, b) => a.t - b.t);
    const winner = order[0].t;
    const ranks = new Array(n).fill(0);
    order.forEach((o, idx) => (ranks[o.i] = idx + 1));

    races.push({ times: outs.map((o) => +o.time.toFixed(3)), ranks });

    for (let i = 0; i < n; i++) {
      const o = outs[i];
      const a = acc[i];
      const rank = ranks[i];
      if (rank === 1) a.wins++;
      if (rank <= 3) a.top3++;
      a.rankSum += rank;
      if (rank < a.best) a.best = rank;
      if (rank > a.worst) a.worst = rank;
      a.timeSum += o.time;
      if (o.time < a.bestTime) a.bestTime = o.time;
      // 着差按马身算：1 马身 ≈ 2.5 米，用该马自己的末速换算
      a.marginSum += ((o.time - winner) * Math.max(1, o.topSpeed)) / 2.5;
      if (o.hpEmpty) a.hpEmpty++;
      a.hpLeftSum += o.hpLeft;
      a.topSum += o.topSpeed;
      a.spurtSum += o.spurtSpeed;
      a.spurtAvgSum += o.spurtAvg;
      o.activated.forEach((id) => a.skillHits.set(id, (a.skillHits.get(id) || 0) + 1));
      if (a.speedCurve.length === 0) {
        a.speedCurve = o.speedCurve;
        a.hpCurve = o.hpCurve;
      }
    }
  }

  const umas: UmaStat[] = cfg.umas.map((u, i) => {
    const a = acc[i];
    const counts = new Map<string, number>();
    for (const sid of u.skills) counts.set(sid, 0);
    a.skillHits.forEach((v, k) => counts.set(k, v));
    return {
      name: u.name,
      winRate: a.wins / N,
      top3Rate: a.top3 / N,
      avgRank: a.rankSum / N,
      bestRank: a.best,
      worstRank: a.worst,
      avgTime: a.timeSum / N,
      bestTime: a.bestTime,
      avgMargin: a.marginSum / N,
      hpEmptyRate: a.hpEmpty / N,
      avgHpLeft: a.hpLeftSum / N,
      avgTopSpeed: a.topSum / N,
      avgSpurtSpeed: a.spurtSum / N,
      avgSpurtAvg: a.spurtAvgSum / N,
      skillRates: [...counts.entries()].map(([id, c]) => ({
        id,
        count: c,
        rate: c / N,
      })),
      speedCurve: a.speedCurve,
      hpCurve: a.hpCurve,
    };
  });

  return {
    courseId: cfg.courseId,
    distance: course.distance,
    races,
    umas,
    elapsedMs: Date.now() - started,
  };
}

/** 赛道详情：给界面做下拉用 */
export interface CourseInfo {
  id: number;
  distance: number;
  surface: number;      // 1 草地 2 泥地
  track: number;        // 10001 起
  turn: number;         // 1 右 2 左 3 直
  course: number;       // 1 无内外 2 内 3 外 4 外→内
  laneMax: number;
  corners: number;
  upSlopes: number;
  downSlopes: number;
}

export function listCourses(): CourseInfo[] {
  const out: CourseInfo[] = [];
  for (let id = 10000; id < 12000; id++) {
    let c: any;
    try {
      c = CourseHelpers.getCourse(id);
    } catch {
      continue;
    }
    if (!c || !c.distance) continue;
    out.push({
      id,
      distance: c.distance,
      surface: c.surface,
      track: c.raceTrackId,
      turn: c.turn,
      course: c.course,
      laneMax: c.laneMax,
      corners: (c.corners || []).length,
      upSlopes: (c.slopes || []).filter((s: any) => s.slope > 0).length,
      downSlopes: (c.slopes || []).filter((s: any) => s.slope < 0).length,
    });
  }
  return out;
}

/** 单条赛道的完整几何，给曲线图标位置用 */
export function courseGeometry(courseId: number) {
  const c: any = CourseHelpers.getCourse(courseId);
  return {
    distance: c.distance,
    corners: c.corners || [],
    slopes: c.slopes || [],
    straights: c.straights || [],
  };
}

/** 单场：给界面分批跑用（每场一个种子，可中途让出主线程刷新进度） */
export function runRaceOnce(cfg: SimConfig, seed: number) {
  const course = CourseHelpers.getCourse(cfg.courseId);
  const n = cfg.umas.length;
  const outs = cfg.umas.map((u, i) =>
    runOne(cfg, u, course, n, (seed * 7919 + i * 104729) >>> 0),
  );
  // 起跑与走位的微小随机：内核是确定性物理，同配置的马会跑出完全相同的成绩，
  // 排名就退化成数组顺序（第一匹永远赢）。真实比赛同配置也有 ±0.05s 的波动。
  const jitter = (i: number) => {
    let x = (Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(i + 1, 0xc2b2ae35)) >>> 0;
    x ^= x >>> 15;
    x = Math.imul(x, 0x2545f491) >>> 0;
    x ^= x >>> 13;
    return ((x % 10000) / 10000 - 0.5) * 0.08;
  };
  const order = outs
    .map((o, i) => ({ i, t: o.time + jitter(i) }))
    .sort((a, b) => a.t - b.t);
  const ranks = new Array(n).fill(0);
  order.forEach((o, idx) => (ranks[o.i] = idx + 1));
  return {
    distance: course.distance,
    times: outs.map((o) => o.time),
    ranks,
    detail: outs.map((o) => ({
      hpEmpty: o.hpEmpty,
      hpLeft: o.hpLeft,
      top: o.topSpeed,
      spurt: o.spurtSpeed,
      spurtAvg: o.spurtAvg,
      act: [...o.activated],
      speedCurve: o.speedCurve,
      hpCurve: o.hpCurve,
    })),
  };
}
