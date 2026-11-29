#!/usr/bin/env node
/* B 站 TV 端登录（扫码 / cookie 两种方式），供网页登录页使用
 *
 * 扫码流程（官方客户端做法）：
 *   1. POST /x/passport-tv-login/qrcode/auth_code → 拿到 auth_code 和可扫的 url
 *   2. 页面上把这个 url 画成二维码，用户用 B 站 App 扫 → App 内点确认
 *   3. GET  /x/passport-tv-login/qrcode/poll → 拿到 access_token
 *
 * 为什么不用账号密码：B 站登录有极验验证码，脚本化极难；TV 扫码是官方给电视端开的口子，
 * 不需要密码、不碰验证码，用户在自己手机上点一下就好。
 *
 * 注意：access_key 就是游戏登录凭据，等同于账号密码，只能存在本地。
 */
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { ACCOUNT_FILE, COOKIES_FILE, ensureDataDir } from './paths.mjs';

const APPKEY = '4409e2ce8ffd12b8';
const APPSEC = '59b43e04ad6965f34319062b478f83dd';
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const md5 = (s) => createHash('md5').update(s, 'utf8').digest('hex');

function mkSign(params) {
  const query = Object.keys(params)
    .sort()
    .map((k) => `${k}=${encodeURIComponent(params[k])}`)
    .join('&');
  return `${query}&sign=${md5(`${query}${APPSEC}`)}`;
}

async function tvPost(url, params, extraHeaders = {}) {
  const r = await fetch(`${url}?${mkSign(params)}`, {
    method: 'POST',
    headers: { 'user-agent': UA, ...extraHeaders },
    body: '',
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw new Error(`B 站接口返回 HTTP ${r.status}`);
  return r.json();
}

/* ---------------- 扫码 ---------------- */

/** 申请一个登录二维码；返回 { authCode, url } */
export async function requestQr() {
  const j = await tvPost('https://passport.bilibili.com/x/passport-tv-login/qrcode/auth_code', {
    appkey: APPKEY,
    local_id: '0',
    ts: String(Math.floor(Date.now() / 1000)),
  });
  if (j.code !== 0 || !j.data?.auth_code) {
    throw new Error(`申请二维码失败：${j.message || j.code}`);
  }
  return {
    authCode: j.data.auth_code,
    // 官方就是给这个 url 画二维码，App 扫开是确认页
    url: j.data.url || `https://passport.bilibili.com/x/passport-tv-login/h5/qrcode/auth?auth_code=${j.data.auth_code}`,
  };
}

/**
 * 轮询扫码状态
 * @returns {{status:'pending'|'scanned'|'expired'|'ok', uid?:string, message?:string}}
 */
export async function pollQr(authCode) {
  let j;
  try {
    j = await tvPost('https://passport.bilibili.com/x/passport-tv-login/qrcode/poll', {
      appkey: APPKEY,
      auth_code: authCode,
      local_id: '0',
      guid: '0'.repeat(32),
      ts: String(Math.floor(Date.now() / 1000)),
    });
  } catch (e) {
    // 网络抖动不要当成二维码失效，让前端继续轮询
    return { status: 'pending', message: String(e.message || e) };
  }

  const d = j.data || {};
  if (j.code === 0 && (d.access_token || d.access_key)) {
    const account = {
      uid: String(d.mid || ''),
      accessKey: String(d.access_token || d.access_key),
      refreshToken: String(d.refresh_token || ''),
      source: 'qr',
      savedAt: new Date().toISOString(),
    };
    ensureDataDir();
    fs.writeFileSync(ACCOUNT_FILE, JSON.stringify(account, null, 2), 'utf8');
    return { status: 'ok', uid: account.uid };
  }
  if (j.code === 86090) return { status: 'scanned', message: '已扫码，请在手机上点确认' };
  if (j.code === 86038) return { status: 'expired', message: '二维码已失效，请刷新' };
  if (j.code === 86101) return { status: 'pending', message: '等待扫码' };
  return { status: 'pending', message: j.message || `code ${j.code}` };
}

/* ---------------- cookie 方式（高级选项） ---------------- */

export function saveCookies(cookies) {
  ensureDataDir();
  fs.writeFileSync(COOKIES_FILE, JSON.stringify(cookies, null, 2), 'utf8');
}

export function readCookies() {
  try {
    return JSON.parse(fs.readFileSync(COOKIES_FILE, 'utf8'));
  } catch {
    return null;
  }
}

/**
 * 用已登录的 B 站 cookie 代确认二维码，换出 access_key（无需手机）
 * @param {{SESSDATA:string, bili_jct:string}} cookies
 */
export async function loginByCookie(cookies) {
  const cookieHeader = Object.entries(cookies)
    .map(([k, v]) => `${k}=${v}`)
    .join('; ');
  const csrf = cookies.bili_jct || '';

  const auth = await tvPost('https://passport.bilibili.com/x/passport-tv-login/qrcode/auth_code', {
    appkey: APPKEY,
    local_id: '0',
    ts: String(Math.floor(Date.now() / 1000)),
  });
  if (auth.code !== 0) throw new Error(`auth_code 失败：${auth.message}`);
  const authCode = auth.data.auth_code;

  const confirm = await fetch('https://passport.bilibili.com/x/passport-tv-login/h5/qrcode/confirm', {
    method: 'POST',
    headers: {
      'user-agent': UA,
      cookie: cookieHeader,
      'content-type': 'application/x-www-form-urlencoded',
      referer: `https://passport.bilibili.com/x/passport-tv-login/h5/qrcode/auth?auth_code=${authCode}`,
    },
    body: new URLSearchParams({ auth_code: authCode, csrf }).toString(),
    signal: AbortSignal.timeout(15000),
  }).then((r) => r.json());

  if (confirm.code !== 0) {
    throw new Error(`Cookie 确认失败：${confirm.message || confirm.code}（多半是 SESSDATA 过期或没复制全）`);
  }

  saveCookies(cookies);

  for (let i = 0; i < 8; i += 1) {
    const p = await tvPost('https://passport.bilibili.com/x/passport-tv-login/qrcode/poll', {
      appkey: APPKEY,
      auth_code: authCode,
      local_id: '0',
      guid: '0'.repeat(32),
      ts: String(Math.floor(Date.now() / 1000)),
    });
    const d = p.data || {};
    if (p.code === 0 && (d.access_token || d.access_key)) {
      const account = {
        uid: String(d.mid || ''),
        accessKey: String(d.access_token || d.access_key),
        refreshToken: String(d.refresh_token || ''),
        source: 'cookie',
        savedAt: new Date().toISOString(),
      };
      ensureDataDir();
      fs.writeFileSync(ACCOUNT_FILE, JSON.stringify(account, null, 2), 'utf8');
      return { status: 'ok', uid: account.uid };
    }
    await new Promise((r) => setTimeout(r, 1500));
  }
  throw new Error('cookie 确认后没换到 access_key，请重试或改用扫码');
}

/* ---------------- 本地状态 ---------------- */

export function readAccount() {
  try {
    return JSON.parse(fs.readFileSync(ACCOUNT_FILE, 'utf8'));
  } catch {
    return null;
  }
}

export function isLoggedIn() {
  const a = readAccount();
  return Boolean(a?.accessKey);
}

export function logout() {
  try {
    fs.unlinkSync(ACCOUNT_FILE);
  } catch {}
}
