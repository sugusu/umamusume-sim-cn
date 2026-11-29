/* 数据目录解析：未设置 UMA_DATA_DIR 时用项目内的 .uma/。
 * 可通过环境变量把自己的凭据放到别处，避免跟着仓库走。 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const DATA_DIR = process.env.UMA_DATA_DIR
  ? path.resolve(process.env.UMA_DATA_DIR)
  : path.join(ROOT, '.uma');

export const ACCOUNT_FILE = path.join(DATA_DIR, 'account.json');
export const COOKIES_FILE = path.join(DATA_DIR, 'cookies.json');

export function ensureDataDir() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  return DATA_DIR;
}
