#!/usr/bin/env node
/* 共用：读凭据 → 恢复会话（失败则重新登录）→ 每个响应都把新 SID 写回盘
 *
 * 游戏服务器每响应一次就换一次 SID，写盘晚一步会话就废。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { UmaClient, sessionSid } from '../src/game/protocol.mjs';
import { DATA_DIR } from './paths.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ACCOUNT = path.join(DATA_DIR, 'account.json');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function readAccount() {
  try {
    return JSON.parse(fs.readFileSync(ACCOUNT, 'utf8'));
  } catch {
    return null;
  }
}

function save(account, session) {
  fs.mkdirSync(path.dirname(ACCOUNT), { recursive: true });
  fs.writeFileSync(ACCOUNT, JSON.stringify({ ...account, ...session, session }, null, 2), 'utf8');
}

/** 续会话：确定性 SID → start_session → load/index（跳过会被 201 拒的 signup） */
async function resume(client) {
  client.user.sid = sessionSid(client.user.viewerId, client.user.deviceId);
  client.uncertain = false;
  await client.postGame('tool/start_session', client.devicePayload());
  await client.call('load/index', { adid: '' });
}

/**
 * @returns {Promise<UmaClient>} 已可用的客户端
 */
export async function connect({ log = () => {} } = {}) {
  const account = readAccount();
  if (!account?.accessKey) throw new Error('没有凭据，先在网页上登录，或按 README 配置账号');

  const client = new UmaClient({
    uid: account.uid,
    accessKey: account.accessKey,
    session: account.session,
    onSession: (s) => save(account, s),
  });

  const s = account.session;
  if (s?.viewer_id && String(s.viewer_id) !== '0' && s?.device_id) {
    // 不重新 signup（会被 201 拒）：确定性 SID + start_session 就是客户端的续会话方式
    client.user.viewerId = String(s.viewer_id);
    try {
      await resume(client);
      save(account, client.session);
      return client;
    } catch (e) {
      // 218 = 维护后新增的「会话对不上」错误码，遇到也走重新登录
      if (!/错误码 (201|217|218|1056|1053)|200007|200000|-500|状态未确认/.test(e.message)) throw e;
      log(`旧会话不可用（${e.message}），重新登录`);
    }
  }

  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      await client.login();
      return client;
    } catch (e) {
      if (!/错误码 201/.test(e.message) || attempt === 2) throw e;
      log(`登录被服务器按 201 拒（重复 signup），${4 + attempt * 3}s 后重试`);
      await sleep((4 + attempt * 3) * 1000);
      client.uncertain = false;
    }
  }
  throw new Error('登录失败');
}
