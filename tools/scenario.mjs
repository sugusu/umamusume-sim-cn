#!/usr/bin/env node
/**
 * race_scenario 解码器（移植自 hakuraku umdb/race_data_parser.py）
 * race_scenario = base64(gzip(自定义二进制))
 * 布局：
 *   header{max_length,version}  → offset = 4 + max_length
 *   float distance_diff_max | int horse_num | int horse_frame_size | int horse_result_size
 *   int padding1 (skip 4+padding1)
 *   int frame_count | int frame_size
 *   frame[] { float time; horse_num × { float distance; u16 lane; u16 speed; u16 hp; i8 temptation; i8 block_front } }
 *   int padding2 (skip)
 *   horse_result[] { int finish_order; f finish_time; f finish_diff; f start_delay; u8 guts; u8 wiz;
 *                    f last_spurt_dist; u8 running_style; int defeat; f finish_time_raw }
 *   int padding3 (skip)
 *   int event_count; event[] { i16 size; { f frame_time; u8 type; u8 param_count; i32 param[] } }
 */
import zlib from 'node:zlib';

export function decodeScenario(b64) {
  const buf = zlib.gunzipSync(Buffer.from(b64, 'base64'));
  let o = 0;
  const i32 = () => { const v = buf.readInt32LE(o); o += 4; return v; };
  const f32 = () => { const v = buf.readFloatLE(o); o += 4; return v; };

  const maxLength = i32();
  const version = i32();
  o = 4 + maxLength; // 回到 header 后

  const distanceDiffMax = f32();
  const horseNum = i32();
  const horseFrameSize = i32();
  const horseResultSize = i32();

  const pad1 = i32(); o += pad1;

  const frameCount = i32();
  const frameSize = i32();

  const frames = [];
  for (let i = 0; i < frameCount; i++) {
    const start = o;
    const time = f32();
    const horses = [];
    for (let h = 0; h < horseNum; h++) {
      const distance = buf.readFloatLE(o); o += 4;
      const lane = buf.readUInt16LE(o); o += 2;
      const speed = buf.readUInt16LE(o); o += 2;
      const hp = buf.readUInt16LE(o); o += 2;
      const temptation = buf.readInt8(o); o += 1;
      const blockFront = buf.readInt8(o); o += 1;
      horses.push({ distance, lane, speed, hp, temptation, blockFront });
      // 若单匹马帧尺寸与结构不同，补齐
      o += horseFrameSize - 12;
    }
    frames.push({ time, horses });
    o = start + frameSize;
  }

  const pad2 = i32(); o += pad2;

  const results = [];
  for (let i = 0; i < horseNum; i++) {
    const start = o;
    const r = {};
    r.finishOrder = buf.readInt32LE(o); o += 4;
    r.finishTime = buf.readFloatLE(o); o += 4;
    r.finishDiff = buf.readFloatLE(o); o += 4;
    r.startDelay = buf.readFloatLE(o); o += 4;
    r.gutsOrder = buf.readUInt8(o); o += 1;
    r.wizOrder = buf.readUInt8(o); o += 1;
    r.lastSpurtDistance = buf.readFloatLE(o); o += 4;
    r.runningStyle = buf.readUInt8(o); o += 1;
    r.defeat = buf.readInt32LE(o); o += 4;
    r.finishTimeRaw = buf.readFloatLE(o); o += 4;
    results.push(r);
    o = start + horseResultSize;
  }

  const pad3 = i32(); o += pad3;

  const eventCount = i32();
  const events = [];
  for (let i = 0; i < eventCount; i++) {
    const size = buf.readInt16LE(o); o += 2;
    const start = o;
    const frameTime = buf.readFloatLE(o); o += 4;
    const type = buf.readUInt8(o); o += 1;
    const paramCount = buf.readUInt8(o); o += 1;
    const params = [];
    for (let k = 0; k < paramCount; k++) { params.push(buf.readInt32LE(o)); o += 4; }
    events.push({ frameTime, type, params });
    o = start + size;
  }

  return { header: { maxLength, version }, distanceDiffMax, horseNum, frameCount, frames, results, events, tail: buf.length - o };
}

/* 事件类型（hakuraku proto） */
export const EVENT_TYPE = {
  0: 'SCORE', 1: 'CHALLENGE_MATCH_POINT', 2: 'NOUSE', 3: 'SKILL', 4: 'COMPETE_TOP',
  5: 'COMPETE_FIGHT', 6: 'RELEASE_CONSERVE_POWER', 7: 'STAMINA_LIMIT_BREAK', 8: 'COMPETE_BEFORE_SPURT',
  9: 'STAMINA_KEEP', 10: 'SECURE_LEAD',
};

/* 单独跑：node tools/scenario.mjs <文件.json>
    判断要看 basename，不能用 endsWith('scenario.mjs')：
   任何叫 xxx-scenario.mjs 的脚本都会误触发这段 CLI（踩过）。 */
if ((process.argv[1] || '').replace(/\\/g, '/').split('/').pop() === 'scenario.mjs') {
  const fs = await import('node:fs');
  const file = process.argv[2] || '.uma/RACESTART-OK-ut1.json';
  const d = JSON.parse(fs.readFileSync(file, 'utf8'));
  const sc = decodeScenario(d.race_result_info.race_scenario);
  console.log('版本', sc.header.version, '| 马数', sc.horseNum, '| 帧数', sc.frameCount, '| 事件', sc.events.length, '| 剩余字节', sc.tail);
  console.log('\n=== 名次 ===');
  const names = d.race_result_info.race_horse_data_array.map((h) => `${h.trained_chara_id}(${h.trainer_name})`);
  const sorted = sc.results.map((r, i) => ({ i, ...r })).sort((a, b) => a.finishOrder - b.finishOrder);
  for (const r of sorted) {
    console.log(`  ${String(r.finishOrder).padStart(2)} 名  ${String(names[r.i]).padEnd(24)} 时间 ${r.finishTime.toFixed(2)}s  差 ${r.finishDiff.toFixed(2)}  跑法 ${r.runningStyle}  迟起 ${r.startDelay.toFixed(3)}`);
  }
  console.log('\n=== 第 0 帧 / 末帧 样例 ===');
  console.log('frame0 t=', sc.frames[0].time, JSON.stringify(sc.frames[0].horses[0]));
  const last = sc.frames[sc.frames.length - 1];
  console.log('last  t=', last.time, JSON.stringify(last.horses[0]));
  console.log('\n=== 技能事件前 5 个 ===');
  for (const e of sc.events.slice(0, 5)) console.log('  t=', e.frameTime.toFixed(2), EVENT_TYPE[e.type], JSON.stringify(e.params));
}
