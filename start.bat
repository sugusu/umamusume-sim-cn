@echo off
chcp 65001 >nul
title 赛马娘简中模拟跑

cd /d "%~dp0"

if not exist node_modules\esbuild (
  echo 首次运行，正在安装依赖...
  npm install
  if errorlevel 1 goto :fail
)

set HTTP_PROXY=
set HTTPS_PROXY=
set http_proxy=
set https_proxy=
set UMA_WEB_PORT=8799
set UMA_WEB_HOST=0.0.0.0
set UMA_OPEN_BROWSER=1

echo 启动中，浏览器会自动打开 http://127.0.0.1:8799
echo 关闭这个窗口即可停止服务。
node tools\uma-web.mjs
if errorlevel 1 goto :fail
exit /b 0

:fail
echo 启动失败，请确认已安装 Node.js 20 或更高版本。
pause
