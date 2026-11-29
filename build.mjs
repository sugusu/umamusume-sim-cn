import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import fs from "node:fs";
import path from "node:path";

const root = path.dirname(fileURLToPath(import.meta.url));
const p = (...a) => path.join(root, ...a);

const common = {
  entryPoints: [p("src/sim.ts")],
  bundle: true,
  sourcemap: false,
  logLevel: "warning",
  loader: { ".json": "json" },
};

// 1) 内核：Node 版 + 浏览器版
await build({ ...common, format: "esm", platform: "node", outfile: p("dist/sim.mjs") });
await build({
  ...common,
  format: "iife",
  globalName: "UmaSim",
  platform: "browser",
  target: ["es2020"],
  alias: { "node:assert": p("src/stub-assert.ts") },
  outfile: p("dist/sim.js"),
});

// 2) 静态数据（赛道/技能/马娘）
execFileSync(process.execPath, [p("src/gen-data.mjs")], { stdio: "inherit" });

// 3) 拼一个可以直接发出去的单文件页面
const safe = (s) => s.replace(/<\/script/gi, "<\\/script");
const tpl = fs.readFileSync(p("app/template.html"), "utf8");
const css = fs.readFileSync(p("app/style.css"), "utf8");
const appjs = fs.readFileSync(p("app/app.js"), "utf8");
const datajs = fs.readFileSync(p("dist/data.js"), "utf8");
const simjs = fs.readFileSync(p("dist/sim.js"), "utf8");

const html = tpl
  .replace("/*CSS*/", () => css)
  .replace("/*DATA*/", () => safe(datajs))
  .replace("/*SIM*/", () => safe(simjs))
  .replace("/*APP*/", () => safe(appjs));

fs.writeFileSync(p("dist/uma-sim.html"), html, "utf8");
console.log(
  `dist/uma-sim.html  ${(Buffer.byteLength(html) / 1024 / 1024).toFixed(2)} MB`,
);
