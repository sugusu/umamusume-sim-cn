/* 把界面要用的静态数据打成一份 window.UMA_DATA，避免 file:// 下的 fetch 限制 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { listCourses } from "../dist/sim.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const r = (p) => path.join(root, "..", p);
const J = (p) => JSON.parse(fs.readFileSync(r(p), "utf8"));

const courses = listCourses();
const trackNames = J("data/tracknames.json");
const skillNames = J("data/skillnames.json");
const skillMeta = J("data/skill_meta.json");
const skillData = J("vendor/data/skill_data.json");
const umas = J("data/umas.json");

const SURFACE = { 1: "草地", 2: "泥地" };
const TURN = { 1: "右", 2: "左", 3: "直" };
/* 游戏 course 字段：1 = 无内外（该场只有一条圈），2 = 内圈，3 = 外圈，4 = 外→内
 * 旧值把 1 当内、2 当外，等于把所有赛道的内外都说反了（阪神 1400 实际是内圈，却显示成外圈）*/
const COURSE = { 1: "", 2: "内", 3: "外", 4: "外→内" };

const courseList = courses.map((c) => {
  const tn = trackNames[String(c.track)] || [];
  const track = tn[2] || tn[1] || (c.track >= 10200 ? "海外赛场" : "第" + (c.track % 100) + "赛马场");
  const label = `${track} ${SURFACE[c.surface]} ${c.distance}m ${TURN[c.turn] || ""}${COURSE[c.course] || ""}`;
  return { ...c, trackName: track, label };
});

const skills = Object.keys(skillNames)
  .map((id) => {
    const nm = skillNames[id];
    const meta = skillMeta[id] || {};
    const sd = skillData[id] || {};
    return {
      id,
      name: Array.isArray(nm) ? nm[0] : String(nm),
      rarity: sd.rarity ?? 0,
      cost: meta.baseCost ?? 0,
      group: meta.groupId ?? 0,
    };
  })
  // 去掉继承版（名字带 (inherited)）——它们和本体是同一个技能，只是价格不同，列出来只会干扰选择
  .filter((s) => s.name && s.name.length && !/\(inherited\)/i.test(s.name))
  .sort((a, b) => a.name.localeCompare(b.name, "zh"));

const umaList = Object.keys(umas).map((id) => ({
  id,
  name: umas[id].name?.[0] || "",
  outfits: umas[id].outfits || {},
}));

const payload = {
  courses: courseList,
  skills,
  umas: umaList,
  trackNames,
  builtAt: new Date().toISOString(),
};

fs.writeFileSync(
  r("dist/data.js"),
  "window.UMA_DATA=" + JSON.stringify(payload) + ";\n",
  "utf8",
);

console.log(
  `data.js: 赛道 ${courseList.length} · 技能 ${skills.length} · 马娘 ${umaList.length} · ${(
    fs.statSync(r("dist/data.js")).size / 1024
  ).toFixed(0)}KB`,
);
