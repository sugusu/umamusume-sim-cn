# 赛马娘简中模拟跑

[![License: GPL v3](https://img.shields.io/badge/license-GPL--3.0--or--later-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%E2%89%A520-339933.svg)](https://nodejs.org/)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20Linux%20%7C%20macOS-lightgrey.svg)](#运行)

输入搭档 ID，选好赛道和条件，在本地模拟《闪耀！优俊少女》简中服练习赛的结果，跑完给出名次、时间、着差和逐场回放。

![首页界面](docs/screenshot-home.png)

两种模式：

| | 模拟跑 | 真跑 |
| --- | --- | --- |
| 计算位置 | 本机浏览器 | 游戏服务器 |
| 需要游戏账号 | 否 | 是（扫码或 Cookie 登录） |
| 结果 | 单马 + 虚拟领跑者模型，只看马身差距 | 真实名次、时间、着差与技能事件，可补 NPC |
| 100 场耗时 | 通常一秒内 | 受接口与排队限制 |
| 账号风险 | 无 | 需自行评估 |

## 功能

- 赛道筛选：赛场、距离、地面、内外道、场地状态、天气、季节
- 人数 9～18 人可选，支持人不够时由服务端补 NPC
- G1 赛事房与普通练习房分组显示，房间号与赛事一一对应
- 10 / 30 / 100 / 300 场批量模拟，逐场回放
- 搭档 ID 批量解析，战绩与回放落在本地数据目录

### 补位是怎么实现的

练习赛 `race_start` 请求中，`entry_num`（上场人数）与 `entry_chara_array`（实际填写的选手数组）长度不一致时，服务端把空位补成 NPC，判据是返回数据里 `viewer_id === 0`。补位由服务器完成，不是本地伪造的马。

## 运行

需要 Node.js 20 或更高版本。

```bash
npm install
node tools/uma-web.mjs
```

浏览器打开 <http://127.0.0.1:8799>。

Windows 用户可直接双击 `start.bat`。

想直接看静态页面（只有模拟跑，不需要接口），用浏览器打开 `dist/uma-sim.html`。

## 登录

真跑需要先登录。页面上的「登录」入口支持扫码或 Cookie。凭据写入数据目录，默认在项目内的 `.uma/`，不会进入版本库。

设置 `UMA_DATA_DIR` 可以把凭据放到其他位置：

```bash
set UMA_DATA_DIR=D:\my-private-data
node tools/uma-web.mjs
```

## 环境变量

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `UMA_WEB_PORT` | `8799` | 监听端口 |
| `UMA_WEB_HOST` | `0.0.0.0` | 监听地址 |
| `UMA_DATA_DIR` | 项目内 `.uma/` | 账号凭据与会话数据目录 |
| `UMA_REQUIRE_LOGIN` | 关闭 | 设为 `1` 时未登录先跳转登录页 |
| `UMA_OPEN_BROWSER` | 关闭 | 设为 `1` 时启动后自动打开浏览器 |
| `UMA_WEB_AUTO_PORT` | 开启 | 设为 `0` 时端口被占用直接退出，不自动顺延 |

## 重新构建

`dist/` 里是已经构建好的产物。改了 `src/` 或 `app/` 后重建：

```bash
npm run build
```

构建脚本会用 esbuild 打包 `src/sim.ts`，生成 `dist/sim.mjs`、`dist/sim.js`、`dist/data.js`，再把它们和 `app/` 拼成 `dist/uma-sim.html`。

## 目录

- `src/`：模拟内核与游戏协议客户端
- `vendor/`：物理与技能判定引擎，来自 uma-skill-tools（GPL-3.0）
- `tools/`：Web 服务、搭档解析、真实比赛与回放数据
- `app/`：页面源码
- `dist/`：构建产物
- `data/`：静态数据表；运行产生的战绩、录像、图标缓存也写在这里，均不入库
- `docs/`：文档配图

## 数据来源与许可

- 物理引擎与技能判定：[uma-skill-tools](https://github.com/alpha123/uma-skill-tools)，作者 alpha123 / pecan，GPL-3.0-or-later。完整许可见 `vendor/LICENSE`。
- 赛道、技能、马娘的简中数据来自公开数据表。

本项目遵循 GPL-3.0-or-later，详见 [LICENSE](LICENSE)。

仅供个人学习和研究使用。真跑会调用游戏服务器接口，请自行评估账号风险；不要在未经授权的情况下对公共接口施压。
