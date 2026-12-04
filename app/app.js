/* 简中服马娘模拟跑 —— 界面逻辑 */
(function () {
  const D = window.UMA_DATA;
  const SIM = window.UmaSim;
  const $ = (id) => document.getElementById(id);
  const el = (t, c, h) => {
    const n = document.createElement(t);
    if (c) n.className = c;
    if (h != null) n.innerHTML = h;
    return n;
  };
  const pct = (x) => (x * 100).toFixed(x > 0 && x < 0.1 ? 1 : 0) + "%";
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  /* 马名/马主名来自游戏服务器（别人起的名字），塞进 innerHTML 前必须转义 */
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const STAT_KEYS = ["spd", "sta", "pow", "gut", "wis"];
  const STAT_CN = { spd: "速度", sta: "耐力", pow: "力量", gut: "根性", wis: "智力" };
  const STYLES = [
    { id: "NIGE", cn: "领跑" },
    { id: "SENKOU", cn: "跟前" },
    { id: "SASHI", cn: "居中" },
    { id: "OIKOMI", cn: "后追" },
  ];
  const APT = ["S", "A", "B", "C", "D", "E", "F", "G"];

  const skillName = new Map(D.skills.map((s) => [s.id, s.name]));
  const umasById = new Map(D.umas.map((u) => [String(u.id), u]));

  /* 卡片 id → 显示名。outfit 是「[秋樱舞娘]」这种带方括号的原样数据。 */
  function umaNameOf(cardId, charaId) {
    const cid = String(cardId || 0);
    const ch = String(charaId || Math.floor(Number(cardId) / 100));
    const base = umasById.get(ch) || umasById.get(cid.slice(0, 4));
    const nm = base?.name || (cid !== "0" ? `卡${cid}` : "未知马娘");
    const of = String(base?.outfits?.[cid] || "").replace(/^\[|\]$/g, "");
    return of ? `${nm}[${of}]` : nm;
  }

  /* 距离档：和内核/后端同一套口径（≤1400 短 / ≤1800 英 / ≤2400 中 / 更长是长） */
  function bandKey(dist) {
    const d = Number(dist) || 2000;
    if (d <= 1400) return "short";
    if (d <= 1800) return "mile";
    if (d <= 2400) return "middle";
    return "long";
  }

  const STYLE_OF_RS = { 1: "NIGE", 2: "SENKOU", 3: "SASHI", 4: "OIKOMI", 5: "NIGE" };
  const APT_KEY_OF_STYLE = { NIGE: "nige", SENKOU: "senko", SASHI: "sashi", OIKOMI: "oikomi" };

  /* ---------- 状态 ---------- */
  const S = {
    mode: "real",           // real = 游戏服务端真跑；sim = 本地马身对比（非实测）
    courseId: 0,
    ground: "good",
    weather: "sunny",
    season: "spring",
    mood: 2,
    samples: 100,
    umas: [],
    results: null,
    raceIdx: 0,            // 单场明细正在看第几场（0 起）
    runId: null,           // 这次结果是哪条留存记录（配合 #r= 分享）
    busy: false,
    laneLoss: true,
    people: 9,             // 参赛人数（赛道人数），和填了几个 ID 无关
    npcFill: true,         // 人不够时让服务器把空位补成 NPC
    /* 房间二选一：
       g1     = G1（皋月赏/有马纪念 这类，赛场确定；这条距离/地面没有 G1 房时自动改用自定义房）
       custom = 优先用同赛道的自定义补位房 */
    roomPrefer: "g1",
    roomInstance: 0,       // >0 = 下拉里点名了一间G1 房（跑的就是那场）
    replayOn: true,        // 开跑时录回放（逐帧数据落在服务端，不占游戏存档位）
    saveRaces: 1,          // 留几场回放（1/3/5/10）
    codes: new Array(18).fill(""),
    resolving: false,
    jobId: null,           // 正在跑的服务端任务（暂停 / 结束要对它发指令）
    paused: false,         // 当前任务是否处于暂停
    requested: 0,          // 这次点的是几场（提前结束时用来对照跑了多少）
  };
  const PEOPLE_MIN = 9;    // 练习房下限
  const PEOPLE_MAX = 18;   // 练习房上限

  /* ---------- 搭档码缓存（离开再回来不用重填） ----------
     两份：localStorage 存码 + 已读出来的阵容（同浏览器立刻恢复）；
     服务端按 IP + 浏览器 id 存一份（换浏览器 / 换网络也能找回来，30 天过期）。
     两边取时间新的那份，免得旧数据把刚填的盖掉。 */
  const LS_CODES = "uma.codes.v1";
  const LS_UMAS = "uma.umas.v1";
  const LS_BID = "uma.bid.v1";
  let codesSaveTimer = 0;

  function getBid() {
    try {
      let b = localStorage.getItem(LS_BID) || "";
      if (!b) {
        b = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
        localStorage.setItem(LS_BID, b);
      }
      return b;
    } catch {
      return "";
    }
  }

  function readLS(key) {
    try { return JSON.parse(localStorage.getItem(key) || "null"); } catch { return null; }
  }
  function writeLS(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* 隐私模式写不进去就算了 */ }
  }

  /** 码变了存一份：本地立刻写，服务端 800ms 防抖（别每敲一位打一次请求） */
  function saveCodes() {
    const list = S.codes.map((v) => String(v || "").replace(/\D/g, "")).filter((v) => v.length >= 7);
    if (!list.length) return;
    writeLS(LS_CODES, { codes: list, at: Date.now() });
    clearTimeout(codesSaveTimer);
    codesSaveTimer = setTimeout(() => {
      fetch("/api/codes/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codes: S.codes, bid: getBid() }),
        keepalive: true,
      }).catch(() => {});
    }, 800);
  }

  function saveUmas() {
    if (!S.umas.length) return;
    writeLS(LS_UMAS, { umas: S.umas, at: Date.now() });
  }

  function applyCodes(list) {
    const codes = (Array.isArray(list) ? list : [])
      .map((x) => String(x || "").replace(/\D/g, ""))
      .filter(Boolean)
      .slice(0, 18);
    if (!codes.length) return false;
    S.people = Math.max(PEOPLE_MIN, Math.min(PEOPLE_MAX, codes.length));
    S.codes = codes.concat(new Array(Math.max(0, 18 - codes.length)).fill(""));
    renderNumPick();
    renderIdGrid();
    return true;
  }

  /** 阵容一起带回来：只恢复了码、马没读出来，回来还是要再点一次「读取」 */
  function restoreUmas(umas) {
    const list = (Array.isArray(umas) ? umas : []).filter((u) => u && u.name && u.stats);
    if (!list.length) return;
    S.umas = list;
    renderUmas();
    idMsg(`上次的 ${list.length} 匹已经带回来了，直接点「跑起来」就行`, "ok");
  }

  async function restoreCodes() {
    const local = readLS(LS_CODES);
    let best = local && Array.isArray(local.codes) && local.codes.length ? local : null;
    try {
      const r = await fetch(`/api/codes?bid=${encodeURIComponent(getBid())}`);
      const j = await r.json();
      if (j && j.ok && Array.isArray(j.codes) && j.codes.length) {
        const remote = { codes: j.codes, at: Number(j.at) || 0 };
        if (!best || remote.at > (Number(best.at) || 0)) best = remote;
      }
    } catch { /* 服务没起就只用本地的 */ }
    if (!best || !applyCodes(best.codes)) return false;
    const u = readLS(LS_UMAS);
    if (u && Array.isArray(u.umas) && u.umas.length) restoreUmas(u.umas);
    return true;
  }

  function clearCodeCache() {
    try {
      localStorage.removeItem(LS_CODES);
      localStorage.removeItem(LS_UMAS);
    } catch { /* ignore */ }
    // 服务端也清掉，否则下次回来又被恢复
    fetch("/api/codes/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ codes: [], bid: getBid() }),
      keepalive: true,
    }).catch(() => {});
  }

  function newUma(name, style, stats, apt, skills) {
    return {
      name: name || "新马娘",
      strategy: style || "SENKOU",
      stats: Object.assign({ spd: 900, sta: 700, pow: 800, gut: 500, wis: 600 }, stats || {}),
      apt: Object.assign({ d: "A", s: "A", st: "A" }, apt || {}),
      skills: skills ? skills.slice() : [],
      code: "",
      owner: "",
      rankScore: 0,
      proper: null,
    };
  }

  /* ---------- 搭档 ID ---------- */
  /* 9 位码 → 完整马娘数据这一步只能在本地做：要游戏登录态 + msgpack 加密，
     浏览器没法直接调。所以走 tools/uma-web.mjs 起的本地服务。
     没有服务时页面照常能用（手填属性），只是「读取」按钮会报错。 */

  function renderNumPick() {
    const sel = $("numSel");
    sel.innerHTML = Array.from({ length: PEOPLE_MAX - PEOPLE_MIN + 1 }, (_, i) => i + PEOPLE_MIN)
      .map((n) => `<option value="${n}" ${S.people === n ? "selected" : ""}>${n} 匹</option>`)
      .join("");
    sel.onchange = () => {
      S.people = +sel.value;
      // 只补不截：切小再切回来时，之前填的码还在
      if (S.codes.length < S.people) {
        S.codes = S.codes.concat(new Array(S.people - S.codes.length).fill(""));
      }
      if (S.people > 16) S.roomInstance = 0;   // G1 房一房 16 人封顶
      renderCoursePickers();
      renderIdGrid();
      refreshNpcOk();
      S.results = null;
    };
  }

  /* 哪些赛道 + 这个人数，勾了「让服务器补 NPC」是真的会补 —— 由服务端按房型算。
     以前前端不看这个，用户勾了以后被静默退回「账号里的马凑」，看得出来才怪。 */
  /* G1 房清单：服务端从实测数据 + 赛场映射算出来，一房一场，直接当房间选 */
  let g1Rooms = [];
  async function loadG1Rooms() {
    try {
      const j = await (await fetch("/api/g1-rooms")).json();
      if (j.ok) {
        g1Rooms = j.rooms || [];
        renderCoursePickers();
      }
    } catch {
      /* 服务没起就只列普通赛道 */
    }
  }

  let npcOk = null;
  let npcOkKey = "";
  const npcAvailability = () => npcOkKey === `${S.people}/${S.roomPrefer}` ? npcOk : null;

  async function refreshNpcOk() {
    // 房型档次也影响哪些赛道能用，所以 key 里带上它
    const key = `${S.people}/${S.roomPrefer}`;
    if (npcOkKey === key) return;
    try {
      const r = await fetch(`/api/npcfill-courses?people=${S.people}&prefer=${S.roomPrefer}`);
      const j = await r.json();
      if (!j.ok || key !== `${S.people}/${S.roomPrefer}`) return;
      npcOk = new Set(j.courses);
      npcOkKey = key;
      renderNumTip();
      renderCoursePickers();
    } catch {
      /* 服务没起就不下结论 */
    }
  }

  /** 填了几个 → 还要补几个，直接写在人数旁边 */
  function renderNumTip() {
    const isCode = (v) => /^\d{7,12}$/.test(String(v || "").trim());
    const filled = S.codes.slice(0, S.people).filter(isCode).length;
    const extra = S.codes.slice(S.people).filter(isCode).length;
    const lack = S.people - filled;
    $("numTip").textContent =
      (!filled
        ? S.npcFill
          ? `没填 ID，${S.people} 匹由服务器补`
          : "还没填 ID，整场都由账号里的马补位"
        : lack > 0
          ? S.npcFill
            ? `${filled} 个 ID，剩下 ${lack} 匹由服务器补 NPC`
            : `${filled} 个 ID，补位 ${lack} 匹`
          : `${filled} 个 ID 刚好够`) + (extra ? `（另有 ${extra} 个超出人数）` : "");
    // 一个都没填的时候才提一句 ID 从哪来，填过就别占地方
    $("idHint").style.display = filled ? "none" : "";

    // 勾了服务器补 NPC，这条赛道却没这种房型 → 当场红字说清，别等跑完才发现是自己的马在补
    const available = npcAvailability();
    const noRoom = !!S.npcFill && !S.roomInstance && available && !available.has(S.courseId);
    if (noRoom) {
      $("numTip").textContent = `${S.people} 匹 · 本赛道无补位房，请减少人数或取消 NPC 补位`;
      $("numTip").style.color = "#e8447f";
    } else {
      $("numTip").style.color = "";
    }
  }

  function renderIdGrid() {
    const box = $("idGrid");
    box.innerHTML = S.codes
      .slice(0, S.people)
      .map(
        (v, i) => `<div class="idcell" data-i="${i}">
          <span class="no">${i + 1}</span>
          <input data-i="${i}" value="${v || ""}" maxlength="12" inputmode="numeric"
                 spellcheck="false" placeholder="9 位搭档 ID">
          <span class="st"></span>
        </div>`,
      )
      .join("");
    box.querySelectorAll("input").forEach((inp) => {
      inp.oninput = () => {
        const i = +inp.dataset.i;
        S.codes[i] = inp.value.replace(/[^\d]/g, "").slice(0, 12);
        if (inp.value !== S.codes[i]) inp.value = S.codes[i];
        inp.closest(".idcell").className = "idcell";
        inp.closest(".idcell").querySelector(".st").textContent = "";
        renderNumTip();
        saveCodes();   // 边填边存，别等人点「读取」才存
      };
      inp.onkeydown = (e) => {
        if (e.key !== "Enter") return;
        const next = box.querySelector(`input[data-i="${+inp.dataset.i + 1}"]`);
        if (next) next.focus();
        else resolveAll();
      };
    });
    renderNumTip();
  }

  function idMsg(text, cls) {
    const n = $("resolveMsg");
    n.className = "idmsg " + (cls || "");
    n.textContent = text || "";
  }

  /** 服务端马数据 → 阵容对象。适性按当前赛道换算（换赛道时会重新算一遍）。 */
  function toUma(h) {
    const c = courseById(S.courseId) || { distance: 2000, surface: 1 };
    const surf = c.surface === 2 ? "dirt" : "turf";
    const strategy = STYLE_OF_RS[h.runningStyle] || "SENKOU";
    const stKey = APT_KEY_OF_STYLE[strategy] || "senko";
    return {
      name: umaNameOf(h.cardId, h.charaId),
      strategy,
      stats: {
        spd: h.stats.spd,
        sta: h.stats.sta,
        pow: h.stats.pow,
        gut: h.stats.gut,
        wis: h.stats.wis,
      },
      apt: {
        d: h.proper.distance[bandKey(c.distance)] || "A",
        s: h.proper.surface[surf] || "A",
        st: h.proper.style[stKey] || "A",
      },
      skills: (h.skills || []).filter((id) => skillName.has(id)),
      code: h.code,
      owner: h.owner || "",
      rankScore: h.rankScore || 0,
      proper: h.proper,
    };
  }

  /** 换赛道/场地后，按新条件重算所有「从搭档 ID 读来的」马的适性 */
  function reattune() {
    const c = courseById(S.courseId);
    if (!c) return;
    const surf = c.surface === 2 ? "dirt" : "turf";
    let touched = false;
    S.umas.forEach((u) => {
      if (!u.proper) return;
      u.apt.d = u.proper.distance[bandKey(c.distance)] || "A";
      u.apt.s = u.proper.surface[surf] || "A";
      u.apt.st = u.proper.style[APT_KEY_OF_STYLE[u.strategy]] || "A";
      touched = true;
    });
    if (touched) renderUmas();
  }

  async function resolveAll() {
    if (S.resolving) return;
    const rows = [];
    S.codes.slice(0, S.people).forEach((v, i) => {
      const d = String(v || "").replace(/\D/g, "");
      if (d) rows.push({ i, code: d });
    });
    if (!rows.length) return idMsg("先填搭档 ID（练习赛 → 搭档）", "err");
    if (rows.some((r) => r.code.length < 7)) {
      return idMsg("搭档 ID 是 9 位数字", "err");
    }

    S.resolving = true;
    $("resolveBtn").disabled = true;
    $("resolveBtn").textContent = `读取中…（${rows.length} 匹）`;
    idMsg("读取中");

    let items;
    try {
      const r = await fetch("/api/resolve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codes: rows.map((x) => x.code) }),
      });
      if (!r.ok) throw new Error(`服务返回 ${r.status}`);
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || "读取失败");
      items = j.items || [];
    } catch (e) {
      S.resolving = false;
      $("resolveBtn").disabled = false;
      $("resolveBtn").textContent = "读取马娘数据";
      const offline = location.protocol === "file:";
      return idMsg(
        offline
          ? "这个页面是离线打不开接口的。到 uma-sim 目录跑 node tools/uma-web.mjs，再从 http://127.0.0.1:8799 打开。"
          : `连不上本地服务（${e.message}）。确认 node tools/uma-web.mjs 还在跑。`,
        "err",
      );
    }

    const good = [];
    let fail = 0;
    items.forEach((it, k) => {
      const row = rows[k];
      if (!row) return;
      const cell = $("idGrid").querySelector(`.idcell[data-i="${row.i}"]`);
      const st = cell?.querySelector(".st");
      if (it.ok) {
        cell.className = "idcell ok";
        st.textContent = "✓";
        st.title = it.cached ? "缓存" : `抓取用了 ${it.ms}ms`;
        good.push(toUma(it.horse));
      } else {
        fail += 1;
        cell.className = "idcell bad";
        st.textContent = "✕";
        st.title = it.error || "读取失败";
      }
    });

    S.resolving = false;
    $("resolveBtn").disabled = false;
    $("resolveBtn").textContent = "读取马娘数据";

    if (!good.length) {
      return idMsg(`一条都没读到，把鼠标放到 ✕ 上看原因`, "err");
    }

    S.umas = good;
    S.results = null;
    renderUmas();
    saveCodes();
    saveUmas();   // 阵容也存一份：下次回来连马带属性一起带出来
    idMsg(fail ? `读到 ${good.length} 匹，${fail} 匹失败` : `${good.length} 匹已填入阵容`, "ok");
  }

  /** 马身对比：把练习 ID 读成真马加进阵容（只取五维/适性/技能，不跑服务端） */
  async function addSimCode() {
    const inp = $("simCode");
    const code = String(inp.value || "").replace(/\D/g, "");
    if (code.length < 7) return simMsg("搭档 ID 是 9 位数字", "err");
    if (S.umas.length >= 18) return simMsg("一场最多 18 匹", "err");
    if (S.umas.some((u) => String(u.code || "") === code)) return simMsg("这匹马已经在阵容里了", "err");
    if (S.resolving) return;

    S.resolving = true;
    $("simAddCode").disabled = true;
    $("simAddCode").textContent = "读取中";
    try {
      const r = await fetch("/api/resolve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codes: [code] }),
      });
      const j = await r.json();
      const it = (j.items || [])[0];
      if (!j.ok || !it || !it.ok) throw new Error((it && it.error) || j.error || "读不到这匹马");
      S.umas.push(toUma(it.horse));
      inp.value = "";
      S.results = null;
      renderUmas();
      simMsg(`${S.umas[S.umas.length - 1].name} 已加进来`, "ok");
    } catch (e) {
      simMsg("读不到：" + ((e && e.message) || "未知原因"), "err");
    }
    S.resolving = false;
    $("simAddCode").disabled = false;
    $("simAddCode").textContent = "加进来";
  }

  function simMsg(text, cls) {
    const n = $("simMsg");
    n.className = "idmsg " + (cls || "");
    n.textContent = text || "";
  }

  /* ---------- 赛道 ---------- */
  function defaultCourse() {
    const want = D.courses.filter((c) => c.surface === 1 && c.distance === 2000);
    return (want.find((c) => c.track === 10005) || want[0] || D.courses[0]).id;
  }

  function courseById(id) {
    return D.courses.find((c) => c.id === id);
  }

  function bandOf(dist) {
    if (dist <= 1400) return "短距离";
    if (dist <= 1800) return "英里";
    if (dist <= 2400) return "中距离";
    return "长距离";
  }

  let filterTrack = "all";
  let filterBand = "all";

  function renderCoursePickers() {
    const tracks = [...new Set(D.courses.map((c) => c.trackName))];
    $("trackChips").innerHTML =
      `<button class="chip ${filterTrack === "all" ? "on" : ""}" data-t="all">全部</button>` +
      tracks
        .map(
          (t) =>
            `<button class="chip ${filterTrack === t ? "on" : ""}" data-t="${t}">${t.replace("赛场", "")}</button>`,
        )
        .join("");
    $("trackChips")
      .querySelectorAll("button")
      .forEach((b) => (b.onclick = () => ((filterTrack = b.dataset.t), renderCoursePickers())));

    const bands = ["全部", "短距离", "英里", "中距离", "长距离"];
    $("bandChips").innerHTML = bands
      .map(
        (b) =>
          `<button class="chip ${(b === "全部" ? "all" : b) === filterBand ? "on" : ""}" data-b="${b === "全部" ? "all" : b}">${b}</button>`,
      )
      .join("");
    $("bandChips")
      .querySelectorAll("button")
      .forEach((b) => (b.onclick = () => ((filterBand = b.dataset.b), renderCoursePickers())));

    const list = D.courses.filter(
      (c) =>
        (filterTrack === "all" || c.trackName === filterTrack) &&
        (filterBand === "all" || bandOf(c.distance) === filterBand),
    );
    const sel = $("courseSel");
    // G1 房排在最上面：一房固定一场，选了就跑那场；下面才是普通赛道（房间由系统挑）
    const g1list = g1Rooms.filter((r) => {
      const c = courseById(r.courseId);
      if (!c) return false;
      if (filterTrack !== "all" && c.trackName !== filterTrack) return false;
      if (filterBand !== "all" && bandOf(c.distance) !== filterBand) return false;
      return S.people <= 16;   // 一房 16 人封顶，18 人场不列
    });
    if (S.roomInstance && !g1list.some((r) => r.instance === S.roomInstance)) S.roomInstance = 0;

    const available = npcAvailability();
    const optCourse = list
      .map((c) => {
        const noNpc = S.mode === "real" && S.npcFill && available && !available.has(c.id);
        const mark = noNpc ? "　· 无补位房" : "";
        const on = !S.roomInstance && c.id === S.courseId;
        return `<option value="${c.id}" ${on ? "selected" : ""}>${c.label}　${bandOf(c.distance)}${mark}</option>`;
      })
      .join("");
    const optG1 = g1list
      .map((r) => {
        const c = courseById(r.courseId);
        const on = S.roomInstance === r.instance;
        return `<option value="g1:${r.instance}" ${on ? "selected" : ""}>${c.trackName} ${c.surface === 2 ? "泥地" : "草地"} ${c.distance}m　·　${r.name} (G1)</option>`;
      })
      .join("");
    sel.innerHTML =
      (optG1 ? `<optgroup label="G1 房">${optG1}</optgroup>` : "") + `<optgroup label="赛道">${optCourse}</optgroup>`;

    if (!S.roomInstance && !list.some((c) => c.id === S.courseId) && list.length) S.courseId = list[0].id;
    sel.value = S.roomInstance ? `g1:${S.roomInstance}` : String(S.courseId);
    if (!sel.value && list.length) {   // 选中的那条被筛掉了：退回第一条
      S.roomInstance = 0;
      S.courseId = list[0].id;
      sel.value = String(S.courseId);
    }
    sel.onchange = () => {
      const v = sel.value || "";
      if (v.startsWith("g1:")) {
        S.roomInstance = +v.slice(3);
        const r = g1Rooms.find((x) => x.instance === S.roomInstance);
        if (r) S.courseId = r.courseId;
      } else {
        S.roomInstance = 0;
        S.courseId = +v;
      }
      renderCourseMeta();
      reattune();
      renderNumTip();
      S.results = null;
    };
    renderCourseMeta();
  }

  function renderCourseMeta() {
    const c = courseById(S.courseId);
    if (!c) return;
    const available = npcAvailability();
    let fillTag = "";
    if (S.roomInstance) {
      fillTag = `<span class="pill ok" title="这场跑下拉里点名的G1 房">G1</span>`;
    } else if (S.mode === "real" && S.npcFill && available) {
      fillTag = available.has(c.id)
        ? `<span class="pill ok">可补 NPC</span>`
        : `<span class="pill bad" title="请减少人数或取消 NPC 补位">无补位房</span>`;
    }
    $("courseMeta").innerHTML = [
      `<span class="pill">${c.distance}m</span>`,
      `<span class="pill">${bandOf(c.distance)}</span>`,
      `<span class="pill">${c.corners} 个弯道</span>`,
      `<span class="pill">上坡 ${c.upSlopes} / 下坡 ${c.downSlopes}</span>`,
      `<span class="pill">${({ 2: "内道", 3: "外道", 4: "外→内" })[c.course] || "无内外"}</span>`,
      fillTag,
    ].join("");
  }

  /* ---------- 阵容 ---------- */
  function renderUmas() {
    const box = $("umaList");
    const real = S.mode === "real";
    // 练习赛页只认搭档 ID：没码的马（比如开局那匹手填的）不上台面
    const list = real ? S.umas.filter((u) => u.code) : S.umas;
    box.innerHTML = "";
    if (!list.length) {
      box.innerHTML = real
        ? `<div class="umpty">还没读马：上面填搭档 ID，点「读取马娘数据」</div>`
        : `<div class="umpty">还没有参赛马</div>`;
    } else {
      list.forEach((u, i) => {
        const card = umaCard(u, i);
        if (real) {
          // 五维/适性/技能是服务端那份存档里的，改了不会生效，只给看；
          // 跑法不同——race_start 的 running_style 由我们自己发，所以放行
          card.classList.add("ro");
          card
            .querySelectorAll(".nm, .stats input, .apts select, .del, .skbtn")
            .forEach((n) => (n.disabled = true));
        }
        box.appendChild(card);
      });
    }
    $("umaHint").textContent = list.length
      ? `${list.length} 匹${real ? "已读进来" : "参赛"}`
      : "";
  }

  function umaCard(u, i) {
    const card = el("div", "uma");
    card.innerHTML = `
      <div class="head">
        <span class="no">${i + 1}</span>
        <input class="nm" value="${esc(u.name)}" maxlength="24" spellcheck="false">
        <button class="del" title="移除">×</button>
      </div>
      <div class="src">
        ${u.code ? `<span class="badge pink">搭档 ${esc(u.code)}</span>` : `<span class="badge">手动填写</span>`}
        ${u.owner ? `<span class="badge">训练员 ${esc(u.owner)}</span>` : ""}
        ${u.rankScore ? `<span class="badge">评价 ${u.rankScore}</span>` : ""}
      </div>
      <div class="styles">
        ${STYLES.map(
          (s) =>
            `<button data-s="${s.id}" class="${u.strategy === s.id ? "on" : ""}">${s.cn}</button>`,
        ).join("")}
      </div>
      <div class="stats">
        ${STAT_KEYS.map(
          (k, j) =>
            `<div class="stat s${j + 1}"><div class="k">${STAT_CN[k]}</div>
             <input type="number" inputmode="numeric" data-k="${k}" value="${u.stats[k]}" min="1" max="2000"></div>`,
        ).join("")}
      </div>
      <div class="apts">
        <div class="field"><label>距离适性</label>${aptSel("d", u.apt.d)}</div>
        <div class="field"><label>场地适性</label>${aptSel("s", u.apt.s)}</div>
        <div class="field"><label>跑法适性</label>${aptSel("st", u.apt.st)}</div>
      </div>
      <div class="skline">
        <button class="skbtn">技能 ${u.skills.length} 个${u.skills.length ? "：" + u.skills.slice(0, 3).map((id) => skillName.get(id) || "?").join("、") : "（点击选择）"}</button>
      </div>`;

    card.querySelector(".nm").oninput = (e) => (u.name = e.target.value);
    card.querySelector(".del").onclick = () => {
      if (S.umas.length <= 1) return;
      S.umas.splice(i, 1);
      S.results = null;
      renderUmas();
    };
    card.querySelectorAll(".styles button").forEach((b) => {
      b.onclick = () => {
        u.strategy = b.dataset.s;
        card.querySelectorAll(".styles button").forEach((x) => x.classList.toggle("on", x === b));
        // 跑法适性跟着跑法走：存档里四档都在，换跑法后要显示对应那一档
        // （真跑时服务端自己按 running_style 取档，这里只是让界面别自相矛盾）
        if (u.proper && u.proper.style) {
          u.apt.st = u.proper.style[APT_KEY_OF_STYLE[u.strategy]] || "A";
          const selSt = card.querySelector('.apts select[data-a="st"]');
          if (selSt) selSt.value = u.apt.st;
        }
        S.results = null;
      };
    });
    card.querySelectorAll(".stat input").forEach((inp) => {
      inp.oninput = () => {
        u.stats[inp.dataset.k] = clamp(+inp.value || 1, 1, 2000);
        S.results = null;
      };
    });
    card.querySelectorAll(".apts select").forEach((sel) => {
      sel.onchange = () => {
        u.apt[sel.dataset.a] = sel.value;
        S.results = null;
      };
    });
    card.querySelector(".skbtn").onclick = () => openSkills(u, card);
    return card;
  }

  function aptSel(key, val) {
    return `<select data-a="${key}">${APT.map(
      (a) => `<option ${a === val ? "selected" : ""}>${a}</option>`,
    ).join("")}</select>`;
  }

  /* ---------- 技能弹窗 ---------- */
  let sheetCtx = null;
  function openSkills(u, card) {
    sheetCtx = { u, card };
    $("mask").classList.add("on");
    $("skSearch").value = "";
    renderSheet("");
    setTimeout(() => $("skSearch").focus(), 50);
  }

  function closeSheet() {
    $("mask").classList.remove("on");
    if (sheetCtx) {
      const { u, card } = sheetCtx;
      const btn = card.querySelector(".skbtn");
      btn.textContent = `技能 ${u.skills.length} 个${u.skills.length ? "：" + u.skills.slice(0, 3).map((id) => skillName.get(id) || "?").join("、") : "（点击选择）"}`;
    }
    S.results = null;
  }

  function renderSheet(q) {
    if (!sheetCtx) return;
    const u = sheetCtx.u;
    $("skPicked").innerHTML = u.skills.length
      ? u.skills
          .map(
            (id) =>
              `<span data-rm="${id}">${skillName.get(id) || id} ×</span>`,
          )
          .join("")
      : `<span style="background:#f1f4fa;color:#9aa2b8">还没选技能</span>`;
    $("skPicked")
      .querySelectorAll("[data-rm]")
      .forEach((s) => (s.onclick = () => {
        u.skills = u.skills.filter((x) => x !== s.dataset.rm);
        renderSheet($("skSearch").value);
      }));

    const key = q.trim().toLowerCase();
    let list = D.skills;
    if (key) list = list.filter((s) => s.name.toLowerCase().includes(key) || s.id.includes(key));
    const shown = list.slice(0, 80);
    const rows = shown
      .map(
        (s) => `<div class="skitem ${u.skills.includes(s.id) ? "on" : ""}" data-id="${s.id}">
        <span class="sn">${s.name}</span>
        <span class="sr">${s.rarity >= 5 ? "固有" : s.rarity >= 3 ? "金" : "白"}</span></div>`,
      )
      .join("");
    const more =
      list.length > shown.length
        ? `<div class="empty">还有 ${list.length - shown.length} 个，换个关键词缩小范围</div>`
        : "";
    $("skList").innerHTML = rows + more;
    $("skList")
      .querySelectorAll(".skitem")
      .forEach((n) =>
        (n.onclick = () => {
          const id = n.dataset.id;
          if (u.skills.includes(id)) u.skills = u.skills.filter((x) => x !== id);
          else if (u.skills.length < 20) u.skills.push(id);
          renderSheet($("skSearch").value);
        }),
      );
  }

  /* ---------- 运行 ---------- */
  /* 自己缓动，不用 behavior:"smooth"：某些环境（含无头浏览器）对平滑滚动
     支持不一致，会停在半路。这条路径在任何浏览器都能确定地到达目标。 */
  function glideTo(top) {
    const from = window.scrollY;
    const dist = top - from;
    if (Math.abs(dist) < 2) return;
    const dur = Math.min(420, Math.max(200, Math.abs(dist) * 0.3));
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      window.scrollTo(0, Math.round(from + dist * e));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* 跑完把结果顶到眼前。按钮在底部固定栏，结果卡在页面上方，
     不主动滚过去，人会以为「点了没反应」。52px 是给 sticky 顶栏让位。 */
  function scrollToResults() {
    const rc = $("resultCard");
    if (!rc) return;
    const raw = rc.getBoundingClientRect().top + window.scrollY - 52;
    // 结果卡贴着页面底部时滚不到「顶部对齐」，钳到底，别滚出白边
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const top = Math.min(Math.max(0, raw), max);
    glideTo(top);
    // rAF 被节流/不支持时的保底：位置没动就直接跳
    if (Math.abs(window.scrollY - top) > 8) {
      setTimeout(() => {
        if (Math.abs(window.scrollY - top) > 8 && Math.abs(window.scrollY) < 4) window.scrollTo(0, top);
      }, 600);
    }
    // 位置不完美时，让结果卡自己闪一下，视线能跟上
    rc.classList.remove("fresh");
    void rc.offsetWidth;
    rc.classList.add("fresh");
    setTimeout(() => rc.classList.remove("fresh"), 2400);
  }

  async function run() {
    if (S.busy) return;
    if (S.mode === "sim") return runSim();
    return runReal();
  }

  /* ---------- 暂停 / 结束 ---------- */
  /** 暂停和结束只在真跑时出现；跑完（或取消）立刻收起，别留在那儿误导人 */
  function showCtl(on, paused) {
    const p = $("pauseBtn");
    const s = $("stopBtn");
    if (!p || !s) return;
    p.hidden = !on;
    s.hidden = !on;
    // 跑起来之后场数不能再改，把那一排让位给「暂停 / 结束」，手机上不挤
    const sp = $("samples");
    if (sp) sp.style.display = on ? "none" : "";
    p.disabled = false;
    s.disabled = false;
    s.textContent = "结束";
    p.textContent = paused ? "继续" : "暂停";
  }

  function setPausedUI(p) {
    if (S.paused === !!p) {
      const btn = $("pauseBtn");
      if (btn) btn.textContent = p ? "继续" : "暂停";
      return;
    }
    S.paused = !!p;
    const btn = $("pauseBtn");
    if (btn) btn.textContent = p ? "继续" : "暂停";
  }

  /** 给服务端发暂停 / 继续 / 结束指令。返回 true 表示服务端认了 */
  async function sendCtl(action) {
    if (!S.jobId) return false;
    try {
      const r = await fetch("/api/real-race/control", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: S.jobId, action }),
      });
      const j = await r.json();
      if (!j.ok) {
        idMsg(j.error || "指令没生效", "err");
        return false;
      }
      return true;
    } catch (e) {
      idMsg("指令没发出去：" + ((e && e.message) || "网络"), "err");
      return false;
    }
  }

  /** 练习赛：只认搭档 ID + 人数。人不齐由服务端那边自动补位。 */
  async function runReal() {
    const codes = S.codes
      .slice(0, S.people)
      .map((v) => String(v || "").replace(/\D/g, ""))
      .filter(Boolean);
    if (!codes.length) return idMsg("先填搭档 ID（游戏里 练习赛 → 搭档）", "err");
    if (codes.some((c) => c.length < 7)) return idMsg("搭档 ID 是 9 位数字", "err");
    // 勾了服务器补 NPC，但这条赛道这个人数根本没有会补位的练习房 → 先说清楚，
    // 别像以前那样静默拿账号里的马凑（用户会以为勾了没用）
    const available = npcAvailability();
    if (S.npcFill && !S.roomInstance && available && !available.has(S.courseId)) {
      return idMsg("所选赛道在这个人数下无补位房，请减少人数或取消服务器补 NPC。", "err");
    }

    /* 用户改过的跑法：码 → 跑法。服务端会拿它覆盖存档里的原跑法。
       只有真在读出来的马才有 strategy，所以这里天然只带上真马。 */
    const styles = {};
    for (const u of S.umas) {
      const c = String(u.code || "").replace(/\D/g, "");
      if (!c) continue;
      if (u.strategy) styles[c] = u.strategy;
    }

    S.busy = true;
    S.paused = false;
    S.jobId = null;
    $("go").disabled = true;
    $("go").textContent = "跑起来…";
    $("prog").style.display = "block";
    $("prog").firstElementChild.style.width = "2%";
    const rt0 = performance.now();
    const want = Math.max(1, Math.min(1000, Number(S.samples) || 100));
    S.requested = want;
    saveCodes();   // 真开跑了，这组码一定值得记下来
    try {
      const res = await fetch("/api/real-race/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          codes,
          people: S.people,
          courseId: S.courseId,
          weather: S.weather,
          season: S.season,
          ground: S.ground,
          motivation: S.mood,
          races: want,
          npcFill: !!S.npcFill,
          roomPrefer: S.roomPrefer,
          instanceId: S.roomInstance || undefined,   // 下拉里点名的G1 房
          replay: !!S.replayOn,
          saveRaces: S.replayOn ? S.saveRaces : 0,
          styles,
        }),
      });
      const sj = await res.json();
      if (!sj.ok || !sj.jobId) throw new Error(sj.error || "没跑起来");
      S.jobId = sj.jobId;
      showCtl(true, false);   // 跑起来了才给「暂停 / 结束」

      // 真跑一场约 1.2 秒，100 场要两分钟，所以看进度而不是干等
      let j = null;
      let cancelled = false;
      let lastMove = Date.now();
      let lastSig = "";
      for (;;) {
        await new Promise((r) => setTimeout(r, 800));
        const pr = await fetch(`/api/real-race/progress?jobId=${encodeURIComponent(sj.jobId)}`);
        const pj = await pr.json();
        if (!pj.ok) throw new Error(pj.error || "进度查不到");
        const done = pj.done || 0;
        const total = pj.total || want;
        const sig = `${pj.state}:${done}`;
        if (sig !== lastSig) {
          lastSig = sig;
          lastMove = Date.now();
        }
        // 排队、暂停都不算卡住：前面可能压着一个 300 场的长任务
        if (pj.queued || pj.paused) lastMove = Date.now();
        $("prog").firstElementChild.style.width = `${Math.max(2, (done / total) * 100)}%`;
        if (pj.state === "cancelled") {
          // 排队时点了结束：没有结果，安静收场，别当报错
          idMsg("已取消，这一场没跑", "");
          cancelled = true;
          break;
        }
        if (pj.paused) {
          setPausedUI(true);
          $("go").textContent = `已暂停 ${done}/${total}`;
        } else {
          setPausedUI(false);
          $("go").textContent = pj.queued
            ? pj.ahead > 0
              ? `排队中，前面 ${pj.ahead} 个`
              : "排队中…"
            : `已跑 ${done}/${total}`;
        }
        if (!pj.running) {
          if (pj.error) throw new Error(pj.error);
          j = pj.result;
          break;
        }
        // 排队时不按场次算超时，只看「多久没动静」
        if (Date.now() - lastMove > 240000) throw new Error("跑太久了，先停下");
      }
      if (!j) {
        // 取消 / 结束得太早（一场都没跑完）：没有结果可渲染，直接收尾
        if (!cancelled && !S.results) idMsg("已经结束，还没有跑完的场次可以看", "");
      } else {
        if (!j.ok) throw new Error(j.error || "没跑起来");
        S.results = realToResults(j, rt0, S.umas);
        S.raceIdx = 0;
        S.runId = j.runId || null;
        renderResults();
        scrollToResults();
      }
    } catch (e) {
      idMsg("没跑起来：" + ((e && e.message) || "未知原因"), "err");
    }
    S.busy = false;
    S.paused = false;
    S.jobId = null;
    S.requested = 0;
    showCtl(false, false);
    $("go").disabled = false;
    $("go").textContent = "跑起来";
    $("prog").style.display = "none";
  }

  /** 马身对比（非实测）：本地内核按五维/适性/技能跑，只算马身，跟游戏服务端无关 */
  async function runSim() {
    if (!S.umas.length) return;

    const co = courseById(S.courseId);
    S.busy = true;
    $("go").disabled = true;
    $("go").textContent = "模拟中…";
    $("prog").style.display = "block";
    $("prog").firstElementChild.style.width = "0%";

    const cfg = {
      courseId: S.courseId,
      ground: S.ground,
      weather: S.weather,
      season: S.season,
      mood: S.mood,
      samples: 1,
      laneLoss: S.laneLoss,
      umas: S.umas.map((u) => ({
        name: u.name,
        speed: u.stats.spd,
        stamina: u.stats.sta,
        power: u.stats.pow,
        guts: u.stats.gut,
        wisdom: u.stats.wis,
        strategy: u.strategy,
        aptDistance: u.apt.d,
        aptSurface: u.apt.s,
        aptStrategy: u.apt.st,
        skills: u.skills,
      })),
    };

    const n = S.umas.length;
    const acc = S.umas.map(() => ({
      wins: 0, top3: 0, rankSum: 0, best: 999, worst: 0,
      timeSum: 0, bestTime: 1e9, marginSum: 0,
      hpLeft: 0, top: 0, spurt: 0,
      skillHits: new Map(), speedCurve: null, hpCurve: null, dist: 0,
    }));
    const total = S.samples;
    const t0 = performance.now();
    let lastYield = t0;

    for (let s = 0; s < total; s++) {
      const r = SIM.runRaceOnce(cfg, (Date.now() + s * 2654435761) >>> 0);
      const winner = Math.min(...r.times);
      for (let i = 0; i < n; i++) {
        const a = acc[i];
        const rank = r.ranks[i];
        if (rank === 1) a.wins++;
        if (rank <= 3) a.top3++;
        a.rankSum += rank;
        a.best = Math.min(a.best, rank);
        a.worst = Math.max(a.worst, rank);
        a.timeSum += r.times[i];
        a.bestTime = Math.min(a.bestTime, r.times[i]);
        a.marginSum += ((r.times[i] - winner) * r.detail[i].top) / 2.5;
        a.hpLeft += r.detail[i].hpLeft;
        a.top += r.detail[i].top;
        a.spurt += r.detail[i].spurtAvg;
        a.dist = r.distance;
        r.detail[i].act.forEach((id) => a.skillHits.set(id, (a.skillHits.get(id) || 0) + 1));
        if (!a.speedCurve) {
          a.speedCurve = r.detail[i].speedCurve;
          a.hpCurve = r.detail[i].hpCurve;
        }
      }
      /* 按时间让出主线程，而不是按场次：1000 场时每 3 场让一次会白等 300 多次，
         每 60ms 让一次既保证界面不冻，又不拖慢总时长 */
      if (performance.now() - lastYield > 60 || s === total - 1) {
        lastYield = performance.now();
        $("prog").firstElementChild.style.width = ((s + 1) / total) * 100 + "%";
        await new Promise((r2) => setTimeout(r2, 0));
      }
    }

    const stats = S.umas.map((u, i) => {
      const a = acc[i];
      const counts = new Map();
      u.skills.forEach((id) => counts.set(id, 0));
      a.skillHits.forEach((v, k) => counts.set(k, v));
      return {
        name: u.name,
        strategy: u.strategy,
        input: u,
        winRate: a.wins / total,
        top3Rate: a.top3 / total,
        avgRank: a.rankSum / total,
        best: a.best,
        worst: a.worst,
        avgTime: a.timeSum / total,
        bestTime: a.bestTime,
        avgMargin: a.marginSum / total,
        avgHpLeft: a.hpLeft / total,
        avgTop: a.top / total,
        avgSpurt: a.spurt / total,
        skills: [...counts.entries()].map(([id, c]) => ({ id, rate: c / total })),
        speedCurve: a.speedCurve || [],
        hpCurve: a.hpCurve || [],
      };
    });

    S.results = {
      stats,
      distance: acc[0].dist,
      courseLabel: co ? `${co.trackName} ${co.distance}m ${co.surface === 2 ? "泥地" : "草地"}` : "",
      samples: total,
      ms: performance.now() - t0,
    };
    renderResults();
    scrollToResults();
    S.busy = false;
    $("go").disabled = false;
    $("go").textContent = "跑起来";
    $("prog").style.display = "none";
  }

  /* ---------- 真跑结果 ---------- */
  const fmtT = (x) => (!Number.isFinite(x) || x <= 0 ? "—" : `${Math.floor(x / 60)}:${(x % 60).toFixed(2).padStart(5, "0")}`);

  function realToResults(j, t0, umas) {
    const byCode = new Map(umas.map((u) => [String(u.code).trim(), u]));
    const stats = (j.field || []).map((f) => {
      const u = f.code ? byCode.get(String(f.code)) : null;
      return {
        idx: f.idx,                 // 服务端场上的序号，单场明细靠它对回马
        name: f.name,
        code: f.code,
        owner: f.owner,
        isFiller: !!f.isFiller,
        strategy: u ? u.strategy : "SENKOU",
        input: u || { stats: { spd: 0, sta: 0, pow: 0, gut: 0, wis: 0 } },
        winRate: (f.winRate || 0) / 100,
        top3Rate: (f.top3Rate || 0) / 100,
        avgRank: f.avgRank || 0,
        bestTime: f.bestTime || 0,
        avgTime: f.avgTime || 0,
        spurtRate: (f.spurtRate || 0) / 100,
        platformSpeed: f.platformSpeed ?? null,
        blockedRate: (f.blockedRate || 0) / 100,
        badStartRate: (f.badStartRate || 0) / 100,
        avgStartDelay: f.avgStartDelay ?? 0,
        competeRate: (f.competeRate || 0) / 100,
        conserveRate: (f.conserveRate || 0) / 100,
        skillFiredAvg: f.skillFiredAvg ?? 0,
        skillCarried: f.skillCarried ?? 0,
        skills: f.skills || [],
        styleRequested: f.styleRequested ?? null,
        styleActual: f.styleActual ?? null,
        rankScore: f.rankScore,
        popularity: f.popularity ?? null,
        fanCount: f.fanCount ?? 0,
        avgSpurt: 0,
        speedCurve: [],
        hpCurve: [],
      };
    });
    return {
      real: true,
      stats,
      distance: (j.course && j.course.distance) || 0,
      courseLabel: (j.course && j.course.label) || "",
      samples: j.raced,
      requested: j.requested || j.raced || 0,
      stopped: !!j.stopped,   // 中途「结束」：只跑了这么多场，不是完整样本
      ms: performance.now() - t0,
      firstRace: j.firstRace || [],
      races: j.races || [],             // 每场明细，支持逐场切换（老记录没有，退回 firstRace）
      filled: j.filledBySelf || 0,
      npcFilled: j.npcFilled || 0,
      npcFillMiss: !!j.npcFillMiss,
      npc: j.npc || null,               // NPC 汇总：跑法分布 + 评分区间
      npcPerRace: j.npcPerRace || [],   // 各场明细
      partners: j.partners || 0,
      people: j.people || (j.field || []).length,
      instanceSource: j.instanceSource || "practice",
      roomKind: j.roomKind || j.instanceSource || "practice",   // practice / g1 / custom
      roomName: j.roomName || "",
      roomPrefer: j.roomPrefer || "g1",
      instanceTrack: j.instanceTrack || "",
      replays: j.replays || [],   // 回放引用（[{id,race,horses,distance}]），点开再取数据
    };
  }

  /* 同名同训练员的（一个人养了两只同卡马娘）光看名字分不出来，补一个评价分；
     不重名的行不加，免得每行都拖着字 */
  function dupSet(rows) {
    const cnt = new Map();
    for (const r of rows) {
      const k = `${r.name}|${r.owner || ""}`;
      cnt.set(k, (cnt.get(k) || 0) + 1);
    }
    return new Set([...cnt].filter(([, n]) => n > 1).map(([k]) => k));
  }
  function whoOf(dups) {
    return (s) => {
      const dup = dups.has(`${s.name}|${s.owner || ""}`);
      let tag = "";
      if (dup) {
        if (s.rankScore) tag = `评价 ${s.rankScore}`;
        else if (s.code) tag = `尾号 ${String(s.code).slice(-4)}`;
      }
      const sub = [s.owner, tag].filter(Boolean).join(" · ");
      const popu = s.popularity
        ? `<span class="badge" title="赛前人气顺位（由面板属性综合决定，智力/根性权重高，不是按粉丝数排）${s.fanCount ? `，粉丝 ${Number(s.fanCount).toLocaleString()}` : ""}">人气${s.popularity}</span>`
        : "";
      return (
        `<b>${esc(s.name)}</b>` +
        popu +
        (s.isFiller ? ' <span class="badge">补位</span>' : "") +
        (!s.isFiller && sub ? `<span class="owner">${esc(sub)}</span>` : "")
      );
    };
  }

  /** 技能发动率：默认收起的下拉列表。点一行展开，能看到每个技能各发动了几成场次，
      包括「带了但一场都没发动」的那些（灰色）。 */
  const skOpen = new Set([0]); // 默认展开第 1 匹（通常排头名，最有参考价值）
  const styleCn = (rs) => ({ 1: "领跑", 2: "跟前", 3: "居中", 4: "后追" })[Number(rs)] || "";
  function renderSkillBox(R) {
    const box = $("skillBox");
    const rows = (R.stats || []).filter((s) => (s.skills || []).length);
    if (!rows.length) {
      box.style.display = "none";
      box.innerHTML = "";
      return;
    }
    box.style.display = "block";
    box.innerHTML =
      `<div class="skt">技能发动率<small>点一行展开　灰色＝带了但一场都没发动</small></div>` +
      rows
        .map((s, i) => {
          const all = (s.skills || [])
            .map((k) => {
              // 真跑：{ id, name, races, rate(0~100) }；模拟跑：{ id, rate(0~1) }
              const real = !!k.name;
              const name = k.name || skillName.get(k.id) || `技能 ${k.id}`;
              const pct = real ? Number(k.rate) || 0 : (Number(k.rate) || 0) * 100;
              return { id: k.id, name, pct: +pct.toFixed(1), races: k.races || 0 };
            })
            .sort((a, b) => b.pct - a.pct || a.name.localeCompare(b.name));
          const dead = all.filter((k) => k.pct <= 0).length;
          const carried = s.skillCarried || all.length;
          const open = skOpen.has(i);
          const items = all
            .map(
              (k) => `<div class="skit ${k.pct > 0 ? "" : "off"}">
              <span class="skn">${esc(k.name)}</span>
              <span class="skr"><i style="width:${Math.max(2, Math.min(100, k.pct))}%"></i></span>
              <b>${k.pct > 0 ? k.pct.toFixed(1) + "%" : "没发动"}</b>
              <em>${k.races ? k.races + " 场" : ""}</em>
            </div>`,
            )
            .join("");
          const st = s.styleRequested
            ? `<span class="skst" title="实际跑法">${styleCn(s.styleActual || s.styleRequested)}</span>`
            : "";
          return `<div class="skacc ${open ? "on" : ""}" data-i="${i}">
            <button class="skhd">
              <b>${esc(s.name)}</b>
              <i>发动 ${s.skillFiredAvg ?? 0}/${carried}</i>
              ${dead ? `<span class="skdead">${dead} 个没发动</span>` : ""}
              ${st}
              <span class="skar">▾</span>
            </button>
            <div class="skbd">${items}</div>
          </div>`;
        })
        .join("");

    box.querySelectorAll(".skhd").forEach((b) => {
      b.onclick = () => {
        const acc = b.parentElement;
        const i = Number(acc.dataset.i);
        if (skOpen.has(i)) skOpen.delete(i);
        else skOpen.add(i);
        acc.classList.toggle("on", skOpen.has(i));
      };
    });
  }

  /* NPC 补位统计：各场跑法人数（逃/先/差/追）+ 评分（五项属性合计）区间。
     NPC 每场重抽，所以主看「平均每场」，逐场明细默认折叠。 */
  function renderNpcBox(R) {
    const box = $("npcBox");
    const s = R && R.npc;
    if (!box) return;
    if (!s || !s.count) {
      // 勾了「让服务器补 NPC」但实际一匹没补：说清楚，别让面板默默消失
      if (R && R.npcFillMiss) {
        box.style.display = "block";
        box.innerHTML = `
          <div class="tagline" style="font-weight:800;margin-bottom:6px;color:#e8447f">这次没有 NPC 补位</div>
          <div style="font-size:12px;color:#6b7488;line-height:1.9">
            勾了「人不够时由服务器补 NPC」，但这个房实际没补人（场上只有你提交的马）。<br>
            已经把这个房型记下来，下次会避开；换条赛道重跑就能看到 NPC 情报。
          </div>`;
        return;
      }
      box.style.display = "none";
      box.innerHTML = "";
      return;
    }
    const per = s.byStyleAvg || {};
    const rows = (R.npcPerRace || [])
      .map(
        (r) => `<tr>
        <td>第 ${r.race} 场</td>
        <td>${r.byStyle?.逃 ?? 0}</td><td>${r.byStyle?.先 ?? 0}</td>
        <td>${r.byStyle?.差 ?? 0}</td><td>${r.byStyle?.追 ?? 0}</td>
        <td>${r.avg}</td><td>${r.max}</td><td>${r.min}</td>
      </tr>`,
      )
      .join("");
    box.style.display = "block";
    box.innerHTML = `
      <div class="tagline" style="font-weight:800;margin-bottom:6px">NPC 补位 ${s.count} 匹 · 平均每场 ${s.perRace} 匹${
        R.roomKind && R.roomKind !== "practice"
          ? ` · <span style="color:${R.roomKind === "g1" ? "#6b46e5" : "#6b7488"}">${
              R.roomKind === "g1" ? `G1「${esc(R.roomName || "")}」` : "自定义房"
            }</span>`
          : ""
      }</div>
      <div style="font-size:12px;color:#6b7488;line-height:1.9">
        跑法（平均每场）：<b>逃</b> ${per.逃 ?? 0} · <b>先</b> ${per.先 ?? 0} · <b>差</b> ${per.差 ?? 0} · <b>追</b> ${per.追 ?? 0}<br>
        评分（速度+耐力+力量+毅力+智力）：平均 <b>${s.avg}</b> · 最高 <b>${s.max}</b> · 最低 <b>${s.min}</b>
      </div>
      <details style="margin-top:8px">
        <summary style="cursor:pointer;font-size:12px;font-weight:800;color:#6b7488">各场明细（NPC 每场重抽）</summary>
        <table style="margin-top:6px">
          <thead><tr><th>场次</th><th>逃</th><th>先</th><th>差</th><th>追</th><th>平均分</th><th>最高</th><th>最低</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </details>`;
  }

  /* 单场明细：第 N / M 场，◀ ▶ 翻页或直接填场次跳转 */
  function renderRacePick(box, R, races) {
    const n = races.length;
    const i = Math.max(0, Math.min(n - 1, S.raceIdx));
    S.raceIdx = i;
    const cur = races[i] || { n: i + 1, t: [] };
    const byIdx = new Map();
    R.stats.forEach((s, k) => byIdx.set(s.idx != null ? s.idx : k, s));
    const rows = (cur.t || []).map(([idx, rank, time, diff, frame, sf, sc, br, sd, cp, cv, sp]) => {
      const s = byIdx.get(idx) || {};
      return {
        name: s.name || `#${idx}`,
        code: s.code,
        owner: s.owner,
        isFiller: s.isFiller,
        rankScore: s.rankScore,
        popularity: s.popularity,
        fanCount: s.fanCount,
        rank,
        finishTime: time,
        diff,
        frameOrder: frame,
        skillFired: sf,
        skillCount: sc,
        blockedRate: (br || 0) / 100,
        badStart: (sd || 0) > 0.08,
        compete: cp || 0,
        conserve: cv || 0,
        spurted: !!sp,
      };
    });
    const who = whoOf(dupSet(rows));
    box.innerHTML = `
      <div class="racebar">
        <button class="rb" data-k="-1" ${i === 0 ? "disabled" : ""} title="上一场">◀</button>
        <span class="rnow">第 <b>${i + 1}</b> / ${n} 场</span>
        <button class="rb" data-k="1" ${i >= n - 1 ? "disabled" : ""} title="下一场">▶</button>
        <input class="rjump" type="number" min="1" max="${n}" value="${i + 1}" inputmode="numeric" title="填场次可直接跳转" aria-label="跳转到第几场">
        <span class="rtip">单场实况</span>
      </div>
      <table>
        <thead><tr><th>名次</th><th>马娘</th><th>完赛</th><th>着差</th><th>闸位</th><th>终盘</th><th>追比</th><th>温存</th></tr></thead>
        <tbody>${rows
          .map(
            (h) => `<tr>
            <td><b>${h.rank}</b></td>
            <td>${who(h)}${h.badStart ? ' <span title="起跑失误">⚠起跑</span>' : ""}</td>
            <td>${fmtT(h.finishTime)}</td>
            <td>${h.diff > 0.005 ? "+" + h.diff.toFixed(2) : "—"}</td>
            <td>${h.frameOrder}</td>
            <td>${h.spurted ? "冲" : "—"}</td>
            <td title="触发追比次数">${h.compete || "—"}</td>
            <td title="进入持久力温存次数">${h.conserve || "—"}</td>
          </tr>`,
          )
          .join("")}</tbody>
      </table>`;

    box.querySelectorAll(".rb").forEach((b) => {
      b.onclick = () => {
        S.raceIdx = Math.max(0, Math.min(n - 1, i + Number(b.dataset.k)));
        renderRacePick(box, R, races);
      };
    });
    const jump = box.querySelector(".rjump");
    if (jump) {
      jump.onchange = () => {
        const v = Math.round(Number(jump.value) || 1);
        S.raceIdx = Math.max(0, Math.min(n - 1, v - 1));
        renderRacePick(box, R, races);
      };
    }
  }

  /* 结果里的房型和已记录赛道。 */
  const ROOM_KIND_NAME = { practice: "练习房", g1: "G1", custom: "自定义房" };
  function renderRoomBox(R, seat) {
    const box = $("roomBox");
    if (!box) return;
    const kind = ROOM_KIND_NAME[R.roomKind] ? R.roomKind : "practice";
    const label = ROOM_KIND_NAME[kind] + (kind !== "practice" && R.roomName ? ` · ${R.roomName}` : "");
    const where = R.instanceTrack || (kind === "practice" ? R.courseLabel : "");
    box.innerHTML = [
      `<span class="rbadge ${kind}">${esc(label)}</span>`,
      where ? `<span class="roommeta">赛场 <b>${esc(where)}</b></span>` : '<span class="roommeta">赛场未记录</span>',
      seat ? `<span class="roommeta">${esc(seat)}</span>` : "",
    ].join("");
    box.style.display = "";
  }

  function renderReal(R) {
    const rate = (s) => s.winRate;
    const best = Math.max(...R.stats.map(rate), 0.01);
    const who = whoOf(dupSet(R.stats));
    const seat =
      R.people && R.partners !== undefined
        ? `${R.people} 匹${
            R.npcFillMiss
              ? ` = ${R.partners} 搭档 + 服务器没补`
              : R.npcFilled
                ? ` = ${R.partners} 搭档 + 服务器补 ${R.npcFilled} NPC`
                : R.filled
                  ? ` = ${R.partners} 搭档 + ${R.filled} 补位`
                  : ""
          }`
        : "";
    // 头部只留「哪条赛道 + 几场」，房型和人数构成挪到下面那条信息栏，免得挤成一行看不清
    $("resHead").textContent =
      `${R.courseLabel}　${R.samples} 场` +
      (R.stopped && R.requested > R.samples ? `（提前结束，原定 ${R.requested} 场）` : "");
    renderRoomBox(R, seat);
    $("chartBox").style.display = "none";

    /* 回放入口：开跑前勾了「录回放」才有，留了几场就列几个 */
    const rpBox = $("replayBox");
    const reps = Array.isArray(R.replays) ? R.replays : [];
    if (reps.length) {
      rpBox.style.display = "block";
      rpBox.innerHTML =
        `<div class="skt">赛道回放<small>3D 逐帧　标题和终点板都带马主 / 评价</small></div><div class="rp-list">` +
        reps
          .map(
            (r) => `<div class="rp-card">
              <button class="rp-main" data-id="${esc(r.id)}">
                <b>第 ${r.race || 1} 场</b>
                <small>3D 回放　${r.horses || 0} 匹${r.distance ? `　${r.distance}m` : ""}</small>
              </button>
              <button class="rp-curve" data-id="${esc(r.id)}" data-race="${r.race || 1}">速度 / 体力曲线</button>
            </div>`,
          )
          .join("") +
        `</div>`;
      rpBox.querySelectorAll(".rp-main").forEach((b) => {
        b.onclick = () => openReplayView(b.dataset.id);
      });
      rpBox.querySelectorAll(".rp-curve").forEach((b) => {
        b.onclick = () => rpOpenById(b.dataset.id, +b.dataset.race || 1, R);
      });
    } else if (R.real) {
      rpBox.style.display = "block";
      rpBox.innerHTML = S.replayOn
        ? `<div class="rp-none">这次没录到回放（第一场就失败了）</div>`
        : `<div class="rp-none">这次没录回放。想看得在开跑前勾上「开跑时录回放」——数据存在本站，不占游戏存档位，也不用删上一个。</div>`;
    } else {
      rpBox.style.display = "none";
      rpBox.innerHTML = "";
    }
    $("resTable").innerHTML = `
      <thead><tr><th>马娘</th><th>胜率</th><th>前三</th><th>均名次</th><th>终盘冲刺</th><th>冲刺速度</th><th>被挡</th><th>出迟</th><th>追比</th><th>温存</th><th>技能</th></tr></thead>
      <tbody>${R.stats
        .map(
          (s) => `<tr>
          <td>${who(s)}<div class="bar"><i style="width:${(rate(s) / best) * 100}%"></i></div></td>
          <td class="win">${pct(s.winRate)}</td>
          <td>${pct(s.top3Rate)}</td>
          <td>${s.avgRank.toFixed(1)}</td>
          <td title="引擎判定进入终盘冲刺（lastSpurtDistance>0）的场次占比">${pct(s.spurtRate)}</td>
          <td title="终盘实际维持的目标速度：末段速度众数的均值。与完赛时间高度相关（r≈-0.97），比瞬时峰值更能反映真实冲刺能力">${s.platformSpeed != null ? s.platformSpeed.toFixed(2) + " <span style='font-size:11px;opacity:.6'>m/s</span>" : "—"}</td>
          <td style="color:${s.blockedRate > 0.15 ? "#e08a00" : "inherit"}">${pct(s.blockedRate)}</td>
          <td style="color:${s.badStartRate > 0.25 ? "#c93b3b" : s.badStartRate > 0.12 ? "#e08a00" : "inherit"}" title="起跑延迟 >0.08s 的场次占比，平均 ${(s.avgStartDelay || 0).toFixed(3)}s">${pct(s.badStartRate)}</td>
          <td title="终盘同位竞争（COMPETE_FIGHT）触发的场次占比，仅在比赛最后 20% 发生">${pct(s.competeRate)}</td>
          <td title="进入持久力温存（STAMINA_KEEP）的场次占比">${pct(s.conserveRate)}</td>
          <td>${s.skillCarried ? `${s.skillFiredAvg}/${s.skillCarried}` : "—"}</td>
        </tr>`,
        )
        .join("")}</tbody>`;
    renderSkillBox(R);
    renderNpcBox(R);

    /* 单场明细：服务端现在每场都留了，可以逐场翻；老记录只有第 1 场，原样铺出来 */
    const box = $("firstRaceBox");
    const races = Array.isArray(R.races) ? R.races : [];
    if (races.length) {
      if (!(S.raceIdx >= 0 && S.raceIdx < races.length)) S.raceIdx = 0;
      box.style.display = "block";
      renderRacePick(box, R, races);
    } else {
      const fr = R.firstRace || [];
      if (fr.length) {
        const whoFr = whoOf(dupSet(fr));
        box.style.display = "block";
        box.innerHTML = `<table>
          <thead><tr><th>名次</th><th>马娘</th><th>完赛</th><th>着差</th><th>闸位</th></tr></thead>
          <tbody>${fr
            .map(
              (h) => `<tr>
            <td><b>${h.rank}</b></td>
            <td>${whoFr(h)}</td>
            <td>${fmtT(h.finishTime)}</td>
            <td>${h.diff > 0.005 ? "+" + h.diff.toFixed(2) : "—"}</td>
            <td>${h.frameOrder}</td>
          </tr>`,
            )
            .join("")}</tbody></table>`;
      } else {
        box.style.display = "none";
      }
    }

    // 服务端没认我们发出去的跑法：说清楚，否则用户以为改了生效
    const ignored = R.stats.filter(
      (s) => s.styleRequested && s.styleActual && s.styleRequested !== s.styleActual,
    );
    const styleWarn = ignored.length
      ? [`<div class="diag bad"><b>跑法没生效</b><span>${ignored
          .slice(0, 3)
          .map((s) => `${esc(s.name)} 发的是${styleCn(s.styleRequested)}、实际跑${styleCn(s.styleActual)}`)
          .join("；")}　会按存档里的跑法跑，改不动</span></div>`]
      : [];

    const diags = R.stats
      .filter((s) => s.spurtRate < 0.5 || s.blockedRate > 0.12 || s.badStartRate > 0.25 || s.conserveRate > 0.5)
      .sort((a, b) => Math.max(b.blockedRate, b.badStartRate, b.conserveRate, 1 - b.spurtRate) - Math.max(a.blockedRate, a.badStartRate, a.conserveRate, 1 - a.spurtRate))
      .slice(0, 3)
      .map((s) => {
        const why = [];
        if (s.spurtRate < 0.5) why.push(`终盘冲刺仅 ${pct(s.spurtRate)}`);
        if (s.blockedRate > 0.12) why.push(`被挡 ${pct(s.blockedRate)}`);
        if (s.badStartRate > 0.25) why.push(`出迟 ${pct(s.badStartRate)}`);
        // 温存高＝体力长期吃紧、中盘后半掉位置争夺
        if (s.conserveRate > 0.5) why.push(`温存 ${pct(s.conserveRate)}`);
        return `<div class="diag bad"><b>${esc(s.name)}</b><span>${why.join("；")}</span></div>`;
      });
    $("resDiag").innerHTML = [...styleWarn, ...diags].join("");

    $("resNote").style.display = "none";
  }

  /* ---------- 结果 ---------- */
  function renderResults() {
    const R = S.results;
    if (!R) {
      $("resultCard").style.display = "none";
      return;
    }
    $("resultCard").style.display = "block";
    if (R.real) {
      renderReal(R);
      return;
    }
    $("chartBox").style.display = "block";
    $("firstRaceBox").style.display = "none";
    $("npcBox").style.display = "none";     // 模拟跑没有 NPC 补位
    $("roomBox").style.display = "none";     // 模拟跑没有房型这回事
    $("replayBox").style.display = "none";   // 模拟跑没有同场逐帧数据，不给回放入口
    renderSkillBox(R);                       // 模拟跑也有技能发动率，别把它藏起来
    const best = Math.max(...R.stats.map((s) => s.winRate));
    const avgSpurt = R.stats.reduce((a, s) => a + s.avgSpurt, 0) / R.stats.length;

    $("resHead").innerHTML = `${R.courseLabel || `${R.distance}m`}　${R.samples} 场`;

    $("resTable").innerHTML = `
      <thead><tr><th>马娘</th><th>胜率</th><th>马身</th><th>均时</th><th title="跑完剩下的体力，越接近 0 越说明耐力刚好卡住">余力</th><th title="末段平均速度（m/s），冲刺能力的直接读数">末段</th><th>前三</th></tr></thead>
      <tbody>${R.stats
        .slice()
        .sort((a, b) => a.avgMargin - b.avgMargin)
        .map(
          (s) => `<tr>
          <td><b>${esc(s.name)}</b>${s.input && s.input.owner ? `<span class="owner">${esc(s.input.owner)}</span>` : ""}<div class="bar"><i style="width:${(s.winRate / Math.max(0.01, best)) * 100}%"></i></div></td>
          <td class="win">${pct(s.winRate)}</td>
          <td title="相对冠军的平均差，2.5 m/s 折算 1 马身">${s.avgMargin < 0.005 ? "—" : "+" + s.avgMargin.toFixed(2)}</td>
          <td>${fmtT(s.avgTime)}</td>
          <td>${Number.isFinite(s.avgHpLeft) && s.avgHpLeft > 0.5 ? Math.round(s.avgHpLeft) : "—"}</td>
          <td>${s.avgSpurt ? s.avgSpurt.toFixed(2) : "—"}</td>
          <td>${pct(s.top3Rate)}</td>
        </tr>`,
        )
        .join("")}</tbody>`;

    drawCharts(R);

    // 败因诊断
    // 全场五维最高值，用来找短板
    const fieldBest = {};
    STAT_KEYS.forEach((k) => {
      fieldBest[k] = Math.max(...R.stats.map((s) => s.input.stats[k]));
    });

    const diags = R.stats.map((s) => {
      const why = [];
      if (s.avgSpurt < avgSpurt * 0.995)
        why.push(`末段均速 ${s.avgSpurt.toFixed(2)}，全场 ${avgSpurt.toFixed(2)}`);

      // 五维里差距最大的那一项
      let worst = null;
      STAT_KEYS.forEach((k) => {
        const gap = fieldBest[k] - s.input.stats[k];
        const rel = gap / Math.max(1, fieldBest[k]);
        if (rel > 0.12 && (!worst || rel > worst.rel)) worst = { k, gap, rel };
      });
      if (worst)
        why.push(`${STAT_CN[worst.k]}比场上最高的低 ${Math.round(worst.gap)}（${s.input.stats[worst.k]} vs ${fieldBest[worst.k]}）`);

      const dead = s.skills.filter((k) => k.rate < 0.35);
      if (s.skills.length && dead.length)
        why.push(`${dead.length} 个技能发动率低于 35%（${dead
          .slice(0, 2)
          .map((k) => skillName.get(k.id) || "?")
          .join("、")}），条件对不上或智力偏低`);
      if (s.skills.length === 0) why.push("没带技能，光靠五维跑");
      if (!why.length) why.push(s.winRate >= best * 0.9 ? "没有明显短板" : "各项都不差，输在手感");
      return { s, why };
    });

    $("resDiag").innerHTML = diags
      .slice()
      .sort((a, b) => b.s.winRate - a.s.winRate)
      .map(({ s, why }) => {
        const cls = s.winRate >= best * 0.9 ? "ok" : "warn";
        return `<div class="diag ${cls}"><b>${esc(s.name)}</b><span>${why.join("；")}</span></div>`;
      })
      .join("");

    $("resNote").style.display = "none";
  }

  /* 马身差曲线：内核每 100m 采一个速度点，沿着赛程积分出累计用时，
     和最快那匹相减再乘速度折算成马身。这是「对比」最直观的一张图 ——
     光看速度曲线，几匹马差个 0.1m/s 全糊成一条线。 */
  function gapSeries(R, colors) {
    const CP = 100;
    const n = Math.min(...R.stats.map((s) => (s.speedCurve || []).length));
    if (!Number.isFinite(n) || n < 3) return [];
    const cum = (s) => {
      const out = [0];
      for (let k = 1; k < n; k++) out.push(out[k - 1] + CP / Math.max(0.5, s.speedCurve[k]));
      return out;
    };
    const base = R.stats.reduce((a, b) => (b.avgTime < a.avgTime ? b : a), R.stats[0]);
    const cBase = cum(base);
    return R.stats.map((s, i) => {
      const c = cum(s);
      const data = [];
      for (let k = 0; k < n; k++) {
        const dt = c[k] - cBase[k];
        data.push(Math.max(0, (dt * Math.max(0.5, base.speedCurve[k])) / 2.5));
      }
      return { data, color: colors[i % colors.length] };
    });
  }

  function drawCharts(R) {
    const colors = ["#e8447f", "#2b6cf6", "#e08a00", "#7c4dff", "#12805c", "#c93b3b", "#0f9bb3", "#8a6d3b",
      "#d4439a", "#4a7c2f", "#7a4a1e", "#3b5bdb"];
    // 图例：同图多线时没有它分不清哪条是谁
    const lg = $("legend");
    if (lg) {
      lg.innerHTML = R.stats
        .map((s, i) => `<span title="${esc(s.name)}"><i style="background:${colors[i % colors.length]}"></i>${esc(s.name)}</span>`)
        .join("");
      lg.style.display = R.stats.length > 1 ? "" : "none";
    }
    const gaps = gapSeries(R, colors);
    const gapMax = gaps.length ? Math.max(...gaps.map((g) => Math.max(...g.data))) : 0;
    const showGap = R.stats.length > 1 && gapMax > 0.05;
    $("cvGap").style.display = showGap ? "block" : "none";
    $("gapTag").style.display = showGap ? "block" : "none";
    if (showGap) draw("cvGap", gaps, 1);
    draw("cvSpeed", R.stats.map((s, i) => ({ data: s.speedCurve, color: colors[i % colors.length] })), 0);
    draw("cvHp", R.stats.map((s, i) => ({ data: s.hpCurve, color: colors[i % colors.length] })), 1);
  }

  function draw(id, series, mode) {
    const cv = $(id);
    const dpr = window.devicePixelRatio || 1;
    const w = cv.clientWidth, h = cv.clientHeight;
    cv.width = w * dpr;
    cv.height = h * dpr;
    const g = cv.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    const pad = { l: 30, r: 8, t: 8, b: 16 };
    let maxV = 0, minV = Infinity, maxLen = 0;
    series.forEach((s) => {
      maxLen = Math.max(maxLen, s.data.length);
      s.data.forEach((v) => {
        if (v > maxV) maxV = v;
        if (v > 0 && v < minV) minV = v;
      });
    });
    if (!maxV || !maxLen) return;
    /* 速度图（mode=0）把纵轴下限抬到曲线最低点以下：几匹马速度只差 1m/s，
       从 0 起画全糊成一条线，抬起来才看得出分叉 */
    const lo = !mode && Number.isFinite(minV) && maxV > minV * 1.5 ? minV * 0.88 : 0;
    maxV *= 1.06;
    const X = (i) => pad.l + (i / Math.max(1, maxLen - 1)) * (w - pad.l - pad.r);
    const Y = (v) => h - pad.b - ((v - lo) / Math.max(0.001, maxV - lo)) * (h - pad.t - pad.b);

    g.strokeStyle = "#eef1f7";
    g.lineWidth = 1;
    for (let k = 0; k <= 3; k++) {
      const y = pad.t + (k / 3) * (h - pad.t - pad.b);
      g.beginPath();
      g.moveTo(pad.l, y);
      g.lineTo(w - pad.r, y);
      g.stroke();
    }
    g.fillStyle = "#c3cad8";
    g.font = "9px system-ui";
    g.fillText(mode ? Math.round(maxV) : maxV.toFixed(1), 2, pad.t + 8);
    g.fillText(lo ? lo.toFixed(1) : "0", 2, h - pad.b);

    series.forEach((s) => {
      if (s.data.length < 2) return;
      g.strokeStyle = s.color;
      g.lineWidth = 1.8;
      g.beginPath();
      s.data.forEach((v, i) => (i ? g.lineTo(X(i), Y(v)) : g.moveTo(X(i), Y(v))));
      g.stroke();
    });
    g.fillStyle = "#c3cad8";
    g.fillText("终点", w - pad.r - 20, h - 4);
  }

  /* ---------- 结果留存（刷新、发链接都找得回来） ---------- */
  async function loadHistory() {
    const card = $("histCard");
    if (!card) return;
    let runs = [];
    try {
      const j = await (await fetch("/api/runs?limit=4")).json();
      runs = (j && j.runs) || [];
    } catch {
      runs = [];
    }
    if (!runs.length) {
      card.style.display = "none";
      return;
    }
    card.style.display = "";
    $("histList").innerHTML = runs
      .map((x) => {
        const t = new Date(x.at);
        const hh = `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
        const champ = x.top && x.top[0] ? x.top[0] : null;
        return `<div class="hrow${S.runId === x.id ? " on" : ""}" data-id="${x.id}">
          <div class="hl"><span class="t">${hh}</span><span class="c">${esc(x.courseLabel)}　${x.people} 匹 · ${x.raced} 场</span></div>
          ${champ ? `<div class="hw"><span>${esc(champ.name)}</span><b>${champ.winRate}%</b></div>` : ""}
        </div>`;
      })
      .join("");
    $("histList")
      .querySelectorAll(".hrow")
      .forEach((n) => (n.onclick = () => loadRun(n.dataset.id)));
  }

  async function loadRun(id) {
    try {
      const j = await (await fetch("/api/runs/" + encodeURIComponent(id))).json();
      if (!j.ok) throw new Error(j.error || "读不到");
      const R = realToResults(j.run.result, performance.now(), S.umas);
      R.at = j.run.at;
      S.results = R;
      S.raceIdx = 0;
      S.runId = id;
      history.replaceState(null, "", "#r=" + id);
      renderResults();
      loadHistory();
      const rc = $("resultCard");
      if (rc && rc.offsetTop) window.scrollTo({ top: Math.max(0, rc.offsetTop - 10), behavior: "smooth" });
    } catch (e) {
      idMsg("载入历史失败：" + ((e && e.message) || "未知原因"), "err");
    }
  }

  /* ---------- 复制成文字（发群里用） ---------- */
  async function copyText(t) {
    // 正常路径：异步剪贴板。手机 QQ / 微信内置浏览器多半也能用
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(t);
        return;
      }
    } catch { /* 没聚焦 / 没权限 → 退到老办法 */ }
    const ta = document.createElement("textarea");
    ta.value = t;
    ta.style.cssText = "position:fixed;left:-9999px;top:0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch { /* noop */ }
    ta.remove();
    if (!ok) throw new Error("浏览器不让复制");
  }

  /** 复制不了时把文字摊在弹层里，让人长按自己选 */
  function showCopyFallback(t) {
    const m = $("cpMask");
    if (!m) return;
    $("cpText").value = t;
    m.classList.add("on");
    setTimeout(() => {
      const ta = $("cpText");
      ta.focus();
      ta.select();
      ta.scrollTop = 0;
    }, 60);
  }

  function resultText() {
    const R = S.results;
    if (!R) return "";
    const lines = [];
    if (R.real) {
      const seat = R.people
        ? `　${R.people} 匹${
            R.npcFillMiss
              ? `（${R.partners} 搭档 + 服务器没补）`
              : R.npcFilled
                ? `（${R.partners} 搭档 + 服务器补 ${R.npcFilled} NPC）`
                : R.filled
                  ? `（${R.partners} 搭档 + ${R.filled} 补位）`
                  : ""
          }`
        : "";
      lines.push(`${R.courseLabel || ""}　${R.samples} 场${seat}`.trim());
      R.stats.forEach((s, i) => {
        const bits = [
          `胜率 ${pct(s.winRate)}`,
          `前三 ${pct(s.top3Rate)}`,
          `均 ${s.avgRank.toFixed(1)}`,
          `终盘 ${pct(s.spurtRate)}`,
          ...(s.platformSpeed != null ? [`冲刺 ${s.platformSpeed.toFixed(2)}m/s`] : []),
          `被挡 ${pct(s.blockedRate)}`,
          `出迟 ${pct(s.badStartRate)}`,
          `追比 ${pct(s.competeRate)}`,
          `温存 ${pct(s.conserveRate)}`,
        ];
        if (s.skillCarried) bits.push(`技能 ${s.skillFiredAvg}/${s.skillCarried}`);
        lines.push(`${String(i + 1).padStart(2, " ")}. ${s.name}${s.popularity ? `［人气${s.popularity}］` : ""}${s.owner ? `（${s.owner}）` : ""}　${bits.join("　")}`);
      });
    } else {
      lines.push(`${R.distance}m　${R.samples} 场（马身对比）`);
      R.stats
        .slice()
        .sort((a, b) => a.avgMargin - b.avgMargin)
        .forEach((s, i) => {
          const mv = s.avgMargin < 0.05 ? "—" : `+${s.avgMargin.toFixed(2)}`;
          lines.push(`${String(i + 1).padStart(2, " ")}. ${s.name}　胜率 ${pct(s.winRate)}　马身 ${mv}`);
        });
    }
    return lines.join("\n");
  }

  /* ---------- 成绩图卡（发群里的那种，固定 1080×1350） ---------- */
  const SHARE_W = 1080;
  const SHARE_H = 1350;
  const SHARE_FONT = '"Microsoft YaHei","PingFang SC","Hiragino Sans GB","Noto Sans CJK SC",sans-serif';

  function shRound(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  /* 图卡上的百分比统一取整，一列数字才不会忽长忽短 */
  function shPct(x) {
    const v = (Number(x) || 0) * 100;
    if (v > 0 && v < 1) return "<1%";
    return Math.round(v) + "%";
  }

  function shCut(ctx, text, maxW) {
    let s = String(text ?? "");
    if (ctx.measureText(s).width <= maxW) return s;
    while (s.length > 1 && ctx.measureText(s + "…").width > maxW) s = s.slice(0, -1);
    return s + "…";
  }

  /* 只画前 9 名：再多手机上就成一张糊纸条了 */
  function drawShareCard(R) {
    const cv = document.createElement("canvas");
    cv.width = SHARE_W;
    cv.height = SHARE_H;
    const ctx = cv.getContext("2d");
    if (!ctx) throw new Error("这个浏览器画不了图");

    const rows = (R.stats || [])
      .slice()
      .sort((a, b) => (b.winRate || 0) - (a.winRate || 0) || (a.avgRank || 99) - (b.avgRank || 99));
    const shown = rows.slice(0, 9);
    const best = Math.max(...rows.map((s) => s.winRate || 0), 0.01);
    const real = !!R.real;
    const L = 96;
    const Rt = SHARE_W - 96;

    ctx.fillStyle = "#f5f6fa";
    ctx.fillRect(0, 0, SHARE_W, SHARE_H);
    ctx.save();
    ctx.shadowColor = "rgba(20,26,46,.10)";
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = "#fff";
    shRound(ctx, 40, 40, SHARE_W - 80, SHARE_H - 80, 36);
    ctx.fill();
    ctx.restore();

    /* 品牌 */
    const g = ctx.createLinearGradient(L, 96, L + 64, 160);
    g.addColorStop(0, "#ff7eb6");
    g.addColorStop(1, "#e8447f");
    ctx.fillStyle = g;
    shRound(ctx, L, 96, 64, 64, 20);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = `bold 34px ${SHARE_FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("跑", L + 32, 130);
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    ctx.fillStyle = "#1c2233";
    ctx.font = `bold 36px ${SHARE_FONT}`;
    ctx.fillText("模拟跑", L + 84, 126);
    ctx.fillStyle = "#9aa2b8";
    ctx.font = `bold 22px ${SHARE_FONT}`;
    ctx.fillText(real ? "简中服 · 练习赛" : "简中服 · 本地模拟", L + 84, 158);

    const now = new Date();
    const p2 = (n) => String(n).padStart(2, "0");
    ctx.textAlign = "right";
    ctx.fillStyle = "#9aa2b8";
    ctx.font = `bold 22px ${SHARE_FONT}`;
    ctx.fillText(`${now.getMonth() + 1} 月 ${now.getDate()} 日　${p2(now.getHours())}:${p2(now.getMinutes())}`, Rt, 120);

    ctx.strokeStyle = "#eceff6";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(L, 196);
    ctx.lineTo(Rt, 196);
    ctx.stroke();

    /* 标题 */
    ctx.textAlign = "left";
    ctx.fillStyle = "#1c2233";
    ctx.font = `bold 44px ${SHARE_FONT}`;
    const title = real ? R.courseLabel || "练习赛" : `${R.distance || ""}m 马身对比`;
    ctx.fillText(shCut(ctx, title, Rt - L), L, 268);

    let sub = `${R.samples || 0} 场`;
    if (real && R.people) {
      sub += ` · ${R.people} 匹`;
      if (R.npcFilled) sub += `（${R.partners} 搭档 + 服务器补 ${R.npcFilled} NPC）`;
      else if (R.npcFillMiss) sub += `（${R.partners} 搭档 · 服务器没补）`;
      else if (R.filled) sub += `（${R.partners} 搭档 + ${R.filled} 补位）`;
    }
    if (real && R.roomKind && R.roomKind !== "practice") {
      sub += R.roomKind === "g1" && R.roomName ? ` · G1「${R.roomName}」` : " · 自定义房";
    }
    ctx.fillStyle = "#6b7488";
    ctx.font = `22px ${SHARE_FONT}`;
    ctx.fillText(shCut(ctx, sub, Rt - L), L, 310);

    /* 行 */
    const top = 396;
    const bottom = 1186;
    const rowH = Math.max(62, Math.min(104, Math.floor((bottom - top) / Math.max(1, shown.length))));
    // 只有一两匹马时别都堆在顶上，垂直居中看着才不空
    const startY = top + Math.max(0, Math.floor((bottom - top - shown.length * rowH) / 2));
    const more = rows.length - shown.length;

    /* 表头跟着第一行走，马少的时候才不会跟数据隔着半张图 */
    const headY = startY > 500 ? startY - 46 : 372;
    ctx.font = `bold 20px ${SHARE_FONT}`;
    ctx.fillStyle = "#9aa2b8";
    ctx.textAlign = "left";
    ctx.fillText("名次 / 马娘", L, headY);
    ctx.textAlign = "right";
    ctx.fillText("胜率", 962, headY);

    shown.forEach((s, i) => {
      const y = startY + i * rowH;
      const mid = y + rowH / 2;
      if (i === 0) {
        ctx.fillStyle = "#fff7fb";
        shRound(ctx, L - 18, y + 3, Rt - L + 36, rowH - 6, 18);
        ctx.fill();
      }
      const rank = i + 1;
      ctx.fillStyle = rank === 1 ? "#e8447f" : rank <= 3 ? "#fde8f1" : "#f1f4fa";
      shRound(ctx, L, mid - 27, 54, 54, 17);
      ctx.fill();
      ctx.fillStyle = rank <= 3 ? (rank === 1 ? "#fff" : "#e8447f") : "#6b7488";
      ctx.font = `bold 27px ${SHARE_FONT}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(rank), L + 27, mid + 1);
      ctx.textBaseline = "alphabetic";

      ctx.textAlign = "left";
      ctx.fillStyle = "#1c2233";
      ctx.font = `bold 27px ${SHARE_FONT}`;
      ctx.fillText(shCut(ctx, s.name || "未知", 470), L + 74, mid - 8);

      const bits = [`前三 ${shPct(s.top3Rate || 0)}`];
      if (real) {
        bits.push(`均名次 ${(s.avgRank || 0).toFixed(1)}`);
        if (s.spurtRate < 0.9) bits.push(`终盘 ${shPct(s.spurtRate)}`);
      } else {
        bits.push(s.avgMargin < 0.05 ? "马身 —" : `马身 +${s.avgMargin.toFixed(2)}`);
      }
      ctx.fillStyle = "#9aa2b8";
      ctx.font = `20px ${SHARE_FONT}`;
      ctx.fillText(shCut(ctx, bits.join(" · "), 470), L + 74, mid + 26);

      const bx = 596;
      const bw = 286;
      ctx.fillStyle = "#eef1f7";
      shRound(ctx, bx, mid - 9, bw, 18, 9);
      ctx.fill();
      const wRate = Math.max(0, Math.min(1, (s.winRate || 0) / best));
      if (wRate > 0) {
        const bg = ctx.createLinearGradient(bx, 0, bx + bw, 0);
        bg.addColorStop(0, "#ffb3d0");
        bg.addColorStop(1, "#e8447f");
        ctx.fillStyle = bg;
        shRound(ctx, bx, mid - 9, Math.max(18, bw * wRate), 18, 9);
        ctx.fill();
      }
      ctx.textAlign = "right";
      ctx.fillStyle = "#e8447f";
      ctx.font = `bold 32px ${SHARE_FONT}`;
      ctx.fillText(shPct(s.winRate || 0), Rt, mid + 11);

      if (i < shown.length - 1) {
        ctx.strokeStyle = "#f4f6fb";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(L + 74, y + rowH);
        ctx.lineTo(Rt, y + rowH);
        ctx.stroke();
      }
    });

    if (more > 0) {
      ctx.textAlign = "left";
      ctx.fillStyle = "#9aa2b8";
      ctx.font = `21px ${SHARE_FONT}`;
      ctx.fillText(`另有 ${more} 匹没画进来`, L + 74, startY + shown.length * rowH + 24);
    }

    // 只填了一两匹时，说明「场上其余都是 NPC」，否则看图的人会以为漏了
    if (real && shown.length <= 2 && R.npcFilled) {
      ctx.textAlign = "left";
      ctx.fillStyle = "#9aa2b8";
      ctx.font = `21px ${SHARE_FONT}`;
      ctx.fillText(
        `其余 ${R.npcFilled} 匹是服务器补的 NPC，每场重抽，不进成绩统计`,
        L + 74,
        startY + shown.length * rowH + 34,
      );
    }

    /* 脚注 */
    ctx.strokeStyle = "#eceff6";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(L, 1212);
    ctx.lineTo(Rt, 1212);
    ctx.stroke();
    ctx.textAlign = "left";
    ctx.fillStyle = "#6b7488";
    ctx.font = `bold 22px ${SHARE_FONT}`;
    const hostTxt = location.host ? `打开 ${location.host} 自己跑一场` : "打开网页自己跑一场";
    ctx.fillText(shCut(ctx, hostTxt, 620), L, 1256);
    ctx.textAlign = "right";
    ctx.fillStyle = "#9aa2b8";
    ctx.font = `20px ${SHARE_FONT}`;
    ctx.fillText(real ? "结果不入库 · 不下粉丝" : "本地算的马身", Rt, 1256);

    return cv;
  }

  let shareUrl = "";

  function openShare() {
    const R = S.results;
    if (!R) return;
    try {
      shareUrl = drawShareCard(R).toDataURL("image/png");
    } catch (e) {
      return idMsg("成绩图没生成出来：" + ((e && e.message) || "浏览器不支持"), "err");
    }
    const img = $("shImg");
    img.src = shareUrl;
    $("shMask").classList.add("on");
  }

  function saveShare() {
    if (!shareUrl) return;
    const name = `模拟跑-${(S.results && S.results.courseLabel) || "结果"}-${(S.results && S.results.samples) || 0}场.png`;
    const a = document.createElement("a");
    a.href = shareUrl;
    a.download = name.replace(/[\\/:*?"<>|\s]+/g, "");
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  /* ---------- 启动 ---------- */
  /* 场次滑条的提示与已选填充。放在这一层是因为 setMode 也要用 ——
     之前写在 boot() 里，setMode 一调就 ReferenceError，整个 boot 从那里断掉，全页按钮都没绑上。 */
  function sampHint() {
    const r = $("sampRange");
    if (!r) return;
    const n = S.samples;
    /* 两种模式的耗时差一个数量级，提示不能混着说：
       练习赛一场约 1.2 秒（卡在游戏接口），本地内核一匹一场约 4 毫秒 */
    const cost =
      S.mode === "real"
        ? `，约 ${Math.max(1, Math.round((n * 1.2) / 60))} 分钟`
        : `，约 ${Math.max(1, Math.round(n * Math.max(1, S.umas.length) * 0.0045))} 秒`;
    r.title = `${n} 场${cost}`;
    // 滑条左侧已选部分涂粉，右侧留灰 —— 不然拖到一半看不出选了多少
    r.style.setProperty("--fill", `${((n - 1) / 999) * 100}%`);
  }

  function setMode(m) {
    S.mode = m === "sim" ? "sim" : "real";
    const real = S.mode === "real";
    document.querySelectorAll("#modeTabs button").forEach((b) => b.classList.toggle("on", b.dataset.m === S.mode));
    $("idCard").style.display = real ? "" : "none";
    $("umaCard").style.display = "";
    $("simTools").style.display = real ? "none" : "";
    $("laneLoss").closest("label").style.display = real ? "none" : "";
    S.results = null;
    idMsg("");
    sampHint();
    renderUmas();
    renderResults();
  }

  function boot() {
    S.courseId = defaultCourse();
    S.umas = [newUma("我的马娘", "SENKOU", { spd: 1150, sta: 780, pow: 900, gut: 520, wis: 700 })];

    renderNumPick();
    renderIdGrid();
    renderCoursePickers();
    renderUmas();
    refreshNpcOk();
    loadG1Rooms();
    setMode("real");

    document.querySelectorAll("#modeTabs button").forEach((b) => (b.onclick = () => setMode(b.dataset.m)));

    $("resolveBtn").onclick = resolveAll;
    $("clearBtn").onclick = () => {
      S.codes = new Array(18).fill("");
      renderIdGrid();
      idMsg("");
      clearCodeCache();
    };

    // 只有「马身对比」用得上：练习赛那边加人一律走搭档 ID，手填的马跑不了真
    $("addUma").onclick = () => {
      if (S.umas.length >= 18) return;
      S.umas.push(
        newUma(`马娘 ${S.umas.length + 1}`, "SENKOU", { spd: 1000, sta: 700, pow: 800, gut: 500, wis: 600 }),
      );
      S.results = null;
      renderUmas();
    };

    $("simAddCode").onclick = addSimCode;
    $("simCode").onkeydown = (e) => {
      if (e.key === "Enter") addSimCode();
    };

    $("groundSel").onchange = (e) => ((S.ground = e.target.value), (S.results = null));
    $("weatherSel").onchange = (e) => ((S.weather = e.target.value), (S.results = null));
    $("seasonSel").onchange = (e) => ((S.season = e.target.value), (S.results = null));
    $("moodSel").onchange = (e) => ((S.mood = +e.target.value), (S.results = null));

    $("laneLoss").onchange = (e) => {
      S.laneLoss = e.target.checked;
      S.results = null;
    };

    $("npcFill").onchange = (e) => {
      S.npcFill = e.target.checked;
      renderNumTip();
      renderCoursePickers();   // 勾上/取消时赛道列表的「无 NPC 补位」标记要跟着变
      S.results = null;
    };

    /* 回放：开跑前决定录不录、留几场。关掉时场数选择置灰（别让人选了个寂寞） */
    $("rpOn").onchange = (e) => {
      S.replayOn = e.target.checked;
      $("rpNumRow").style.opacity = S.replayOn ? "1" : ".45";
      $("rpNum").disabled = !S.replayOn;
      S.results = null;
    };
    $("rpNum").onchange = (e) => {
      S.saveRaces = +e.target.value;
      S.results = null;
    };
    $("rpNum").disabled = !S.replayOn;
    $("rpNumRow").style.opacity = S.replayOn ? "1" : ".45";
    rpViewBind();

    /* 场次：滑条 1~1000 拖个大概，旁边数字手输补精度（1~1000 线性拖不准小值） */
    const sRange = $("sampRange");
    const sNum = $("sampNum");
    const clampN = (v) => Math.max(1, Math.min(1000, Math.round(Number(v) || 1)));
    S.samples = clampN(S.samples);
    sRange.value = S.samples;
    sNum.value = S.samples;
    sRange.oninput = () => {
      S.samples = clampN(sRange.value);
      sNum.value = S.samples;
      sampHint();
    };
    const syncFromNum = () => {
      S.samples = clampN(sNum.value);
      sRange.value = S.samples;
      sNum.value = S.samples;
      sampHint();
    };
    sNum.onchange = syncFromNum;
    sNum.onblur = syncFromNum;
    sampHint();

    $("go").onclick = run;

    /* 暂停 / 继续：只切状态，服务端在两场之间生效（正在跑的那场不打断） */
    $("pauseBtn").onclick = async () => {
      if (!S.busy || !S.jobId) return;
      const want = !S.paused;
      $("pauseBtn").disabled = true;
      const ok = await sendCtl(want ? "pause" : "resume");
      if (ok) setPausedUI(want);
      $("pauseBtn").disabled = false;
    };

    /* 结束：不跑剩下的场次，直接按「目前已经跑完的」出成绩 */
    $("stopBtn").onclick = async () => {
      if (!S.busy || !S.jobId) return;
      $("stopBtn").disabled = true;
      $("stopBtn").textContent = "收尾中";
      await sendCtl("end");
    };
    $("shareImg").onclick = openShare;
    $("shSave").onclick = saveShare;
    $("shClose").onclick = () => $("shMask").classList.remove("on");
    $("shMask").onclick = (e) => {
      if (e.target.id === "shMask") $("shMask").classList.remove("on");
    };
    $("copyRes").onclick = async () => {
      const t = resultText();
      if (!t) return;
      const btn = $("copyRes");
      try {
        await copyText(t);
        btn.textContent = "已复制";
        btn.classList.add("on");
      } catch {
        btn.textContent = "复制失败";
        // 极少数浏览器不给复制：把文字摊在弹层里，让人长按自己选
        showCopyFallback(t);
      }
      setTimeout(() => {
        btn.textContent = "复制";
        btn.classList.remove("on");
      }, 1600);
    };
    $("mask").onclick = (e) => {
      if (e.target.id === "mask") closeSheet();
    };
    $("cpMask").onclick = (e) => {
      if (e.target.id === "cpMask") $("cpMask").classList.remove("on");
    };
    $("cpClose").onclick = () => $("cpMask").classList.remove("on");
    $("skClose").onclick = closeSheet;
    $("skSearch").oninput = (e) => renderSheet(e.target.value);
    rpBind();   // 第 1 场回放的播放器

    /* 支持 ?codes=000000000,111111111 直接带码进来（分享/自测都方便）
       加 &run=1 读完自动跑一场。没带参数就把上次填的码/阵容恢复出来 */
    const qs = new URLSearchParams(location.search);
    const pre = qs.get("codes");
    if (pre) {
      const list = pre
        .split(/[,\s、，]+/)
        .map((x) => x.replace(/\D/g, ""))
        .filter(Boolean)
        .slice(0, 16);
      if (list.length) {
        S.people = Math.max(PEOPLE_MIN, Math.min(PEOPLE_MAX, list.length));
        S.codes = list.concat(new Array(Math.max(0, 18 - list.length)).fill(""));
        renderNumPick();
        renderIdGrid();
        setTimeout(async () => {
          await resolveAll();
          if (qs.get("run") && S.umas.length >= 1) run();
        }, 50);
      }
    } else {
      // 没带码：把上次填的带回来（本地优先，服务端那份更新就用服务端的）
      restoreCodes().catch(() => {});
    }

    /* 历史战绩卡片已移除：不再按 #r= 载入，也不再拉列表 */
  }

  /* ---------- 3D 回放浮层 ----------
     回放页是独立页面（/replay?id=xxx），这里只负责把它铺满全屏。
     这样回放崩了也不会把结果页带下水，手机上也不用开新标签。 */
  function openReplayView(id) {
    if (!id) return;
    $("rpFrame").src = `/replay?id=${encodeURIComponent(id)}`;
    $("rpView").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeReplayView() {
    $("rpView").hidden = true;
    $("rpFrame").src = "about:blank";
    document.body.style.overflow = "";
  }
  function rpViewBind() {
    // 回放页里的「关闭」按钮：跨域拿不到 parent.document，用 postMessage
    window.addEventListener("message", (e) => {
      if (e && e.data && e.data.type === "replay-close") closeReplayView();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("rpView").hidden) closeReplayView();
    });
  }

  /* 「速度 / 体力曲线」：把落盘的回放取回来喂给 A 档曲线播放器 */
  async function rpOpenById(id, race, R) {
    try {
      const r = await fetch(`/api/replay/${encodeURIComponent(id)}.json`);
      const j = await r.json();
      if (!j.ok || !j.data) throw new Error(j.error || "取不到回放数据");
      const d = j.data;
      rpOpen(d, {
        courseLabel: (R && R.courseLabel) || d.meta?.courseLabel || "",
        distance: d.course?.distance || (R && R.distance) || 0,
        race,
      });
    } catch (e) {
      idMsg("曲线打不开：" + ((e && e.message) || "未知原因"), "err");
    }
  }

  /* ---------- 赛道回放（A 档：速度 / 体力 / 被挡 曲线动画） ----------
     数据来自服务端 race_scenario，只有真跑才有（模拟跑是一匹匹单独求解，
     没有同场逐帧数据）。结构：
       rep.horses[i] = { name, code, style, rank }
       rep.t[k]      = 第 k 帧时间（秒），采样约 0.5s 一帧
       rep.f[k][i]   = [前进距离, 速度, 体力, 被挡 0/1]
       rep.ev        = [{ t, si, id }] 技能发动点
     ⚠️ 帧里的马按「闸位 frame_order」排，不是提交顺序。服务端在 real-race.mjs
        里已经把 horses 按同一顺序重排过，所以 f[k][i] 直接对 horses[i]。 */
  const RP = {
    rep: null, meta: null,
    cv: null, ctx: null, off: null,
    w: 0, h: 0, dpr: 1,
    tMax: 1, t: 0,
    playing: false, raf: 0, last: 0,
    vMax: 1, hpMax: 1, finishT: null,
    legend: [], hide: new Set(),
    colors: ["#e8447f", "#2b6cf6", "#e08a00", "#12805c", "#7c4dff", "#c93b3b",
             "#0d9e9e", "#8b5a2b", "#d4459e", "#3a7d44", "#b26a00", "#4a5bd4"],
  };
  const RP_PAD = { l: 40, r: 10, t: 14, b: 18 };

  function rpColorOf(i) {
    return RP.colors[i % RP.colors.length];
  }

  /* 帧里每匹马是一行数组：
       旧格式 [距离, 速度, 体力, 被挡]
       新格式 [距离, 车道, 速度, 体力, 被挡]   ← 2.5D 渲染要车道
     两种都认，老的留存记录不会打不开 */
  const RP_F = {
    dist: (r) => r[0] || 0,
    spd: (r) => (r.length >= 5 ? r[2] : r[1]) || 0,
    hp: (r) => (r.length >= 5 ? r[3] : r[2]) || 0,
    blk: (r) => (r.length >= 5 ? r[4] : r[3]) || 0,
  };

  /* 名字太长会撑爆图例：去掉 [服装名]，留主名 + 码尾三位 */
  function rpName(h) {
    const raw = String(h.name || "");
    const base = raw.replace(/\[[^\]]*\]/g, "").trim() || raw || "?";
    const tail = h.code ? String(h.code).slice(-3) : "";
    return tail ? `${base}·${tail}` : base;
  }

  function rpGeom() {
    const P = RP_PAD;
    const innerW = Math.max(10, RP.w - P.l - P.r);
    const innerH = Math.max(10, RP.h - P.t - P.b);
    const gap = innerH * 0.035;
    const spdH = innerH * 0.40;
    const hpH = innerH * 0.24;
    const blkH = innerH * 0.22;
    const spdTop = P.t;
    const hpTop = spdTop + spdH + gap * 2;
    const blkTop = hpTop + hpH + gap * 2;
    return { innerW, spdH, hpH, blkH, spdTop, hpTop, blkTop, P, gap };
  }

  function rpFrameNow() {
    const rep = RP.rep;
    const ts = rep.t, n = ts.length;
    const t = clamp(RP.t, 0, RP.tMax);
    let lo = 0;
    if (t >= ts[n - 1]) lo = Math.max(0, n - 2);
    else if (t > ts[0]) {
      let a = 0, b = n - 1;
      while (b - a > 1) { const m = (a + b) >> 1; if (ts[m] <= t) a = m; else b = m; }
      lo = a;
    }
    const hi = Math.min(n - 1, lo + 1);
    const span = Math.max(1e-6, ts[hi] - ts[lo]);
    const fr = clamp((t - ts[lo]) / span, 0, 1);
    const A = rep.f[lo], B = rep.f[hi] || A;
    return rep.horses.map((_, i) => {
      const a = A[i] || [0, 0, 0, 0];
      const b = B[i] || a;
      // 返回 [距离, 速度, 体力, 被挡]；帧里多一个「车道」字段，用 RP_F 统一取
      return [
        RP_F.dist(a) + (RP_F.dist(b) - RP_F.dist(a)) * fr,
        RP_F.spd(a) + (RP_F.spd(b) - RP_F.spd(a)) * fr,
        RP_F.hp(a) + (RP_F.hp(b) - RP_F.hp(a)) * fr,
        RP_F.blk(a),
      ];
    });
  }

  function rpNiceStep(max, n) {
    const raw = max / n;
    const p = Math.pow(10, Math.floor(Math.log10(Math.max(1e-6, raw))));
    const c = [1, 2, 2.5, 5, 10].map((k) => k * p).find((v) => v >= raw);
    return c || p * 10;
  }

  /* 静态层：网格、坐标轴、每匹的速度/体力曲线、技能点、被挡条带。
     播放时只把这一层 drawImage 上去再画游标，不重算 3000 个点。 */
  function rpDrawStatic() {
    const rep = RP.rep;
    if (!rep || !RP.w) return;
    const g = rpGeom();
    const off = document.createElement("canvas");
    off.width = Math.max(1, Math.round(RP.w * RP.dpr));
    off.height = Math.max(1, Math.round(RP.h * RP.dpr));
    const x = off.getContext("2d");
    x.setTransform(RP.dpr, 0, 0, RP.dpr, 0, 0);
    x.clearRect(0, 0, RP.w, RP.h);

    const xOf = (t) => g.P.l + (t / RP.tMax) * g.innerW;
    const ySpd = (v) => g.spdTop + g.spdH * (1 - clamp(v / RP.vMax, 0, 1));
    const yHp = (hp) => g.hpTop + g.hpH * (1 - clamp(hp / RP.hpMax, 0, 1));
    const font = "10px -apple-system,'Segoe UI','Microsoft YaHei',sans-serif";

    // 时间网格
    x.strokeStyle = "#eef1f8";
    x.lineWidth = 1;
    x.fillStyle = "#9aa2b8";
    x.font = font;
    const stepT = rpNiceStep(RP.tMax, 6);
    for (let t = 0; t <= RP.tMax + 1e-6; t += stepT) {
      const px = Math.round(xOf(t)) + 0.5;
      x.beginPath(); x.moveTo(px, g.spdTop); x.lineTo(px, g.blkTop + g.blkH); x.stroke();
      x.fillText(`${Math.round(t)}s`, px - 5, RP.h - 5);
    }

    // 速度轴（按全场最高速度归一化，画百分比）
    for (const p of [0, 0.5, 1]) {
      const py = Math.round(g.spdTop + g.spdH * (1 - p)) + 0.5;
      x.beginPath(); x.moveTo(g.P.l, py); x.lineTo(g.P.l + g.innerW, py); x.stroke();
      x.fillText(`${Math.round(p * 100)}%`, 6, py + 3);
    }
    // 体力轴
    for (const p of [0, 0.5, 1]) {
      const py = Math.round(g.hpTop + g.hpH * (1 - p)) + 0.5;
      x.beginPath(); x.moveTo(g.P.l, py); x.lineTo(g.P.l + g.innerW, py); x.stroke();
      x.fillText(`${Math.round(p * 100)}%`, 6, py + 3);
    }

    // 区域标题（带白底，压在曲线上也读得出来）
    x.font = `700 ${font}`;
    const tag = (text, tx, ty) => {
      const tw = x.measureText(text).width;
      x.fillStyle = "rgba(255,255,255,.9)";
      x.fillRect(tx - 3, ty - 9, tw + 6, 12);
      x.fillStyle = "#a8b0c4";
      x.fillText(text, tx, ty);
    };
    tag("速度", g.P.l + 5, g.spdTop + 11);
    tag("体力", g.P.l + 5, g.hpTop + 11);
    tag("被挡", g.P.l + 5, g.blkTop + 10);

    // 曲线
    const n = rep.f.length;
    rep.horses.forEach((_, i) => {
      if (RP.hide.has(i)) return;
      x.strokeStyle = rpColorOf(i);
      x.lineWidth = 1.5;
      x.lineJoin = "round";
      x.beginPath();
      for (let k = 0; k < n; k++) {
        const row = rep.f[k][i];
        if (!row) continue;
        const px = xOf(rep.t[k]);
        const py = ySpd(RP_F.spd(row));
        k ? x.lineTo(px, py) : x.moveTo(px, py);
      }
      x.stroke();
      x.beginPath();
      for (let k = 0; k < n; k++) {
        const row = rep.f[k][i];
        if (!row) continue;
        const px = xOf(rep.t[k]);
        const py = yHp(RP_F.hp(row));
        k ? x.lineTo(px, py) : x.moveTo(px, py);
      }
      x.stroke();
    });

    // 技能发动点（画在速度曲线上）
    (rep.ev || []).forEach((e) => {
      const i = e.si;
      if (!(i >= 0) || i >= rep.horses.length || RP.hide.has(i)) return;
      const t = clamp(e.t, 0, RP.tMax);
      // 找该时间最近的一帧，取该马速度
      let k = 0;
      while (k < n - 1 && rep.t[k + 1] <= t) k++;
      const row = rep.f[k] && rep.f[k][i];
      if (!row) return;
      x.fillStyle = rpColorOf(i);
      x.beginPath();
      x.arc(xOf(t), ySpd(RP_F.spd(row)), 2.6, 0, Math.PI * 2);
      x.fill();
      x.strokeStyle = "#fff";
      x.lineWidth = 1;
      x.stroke();
    });

    // 被挡条带（每匹一行，红 = 该帧贴着前马跑）
    const rows = rep.horses.length;
    const rowH = g.blkH / Math.max(1, rows);
    rep.horses.forEach((_, i) => {
      if (RP.hide.has(i)) return;
      const y = g.blkTop + rowH * i;
      x.fillStyle = "#f1f4fa";
      x.fillRect(g.P.l, y + 0.5, g.innerW, Math.max(1, rowH - 1.2));
      x.fillStyle = "rgba(201,59,59,.85)";
      let start = -1;
      for (let k = 0; k <= n; k++) {
        const on = k < n && rep.f[k][i] && RP_F.blk(rep.f[k][i]) === 1;
        if (on && start < 0) start = k;
        if (!on && start >= 0) {
          const x1 = xOf(rep.t[start]);
          const x2 = xOf(rep.t[Math.max(start, k - 1)]);
          x.fillRect(x1, y + 0.5, Math.max(1.5, x2 - x1), Math.max(1, rowH - 1.2));
          start = -1;
        }
      }
    });

    // 终点线（第一名跑到赛道距离的那一刻）：右边那段下坠是赛后减速，别当成绩看
    if (RP.finishT && RP.finishT < RP.tMax - 0.3) {
      const fx = Math.round(xOf(RP.finishT)) + 0.5;
      x.strokeStyle = "rgba(43,108,246,.5)";
      x.lineWidth = 1;
      x.setLineDash([4, 3]);
      x.beginPath();
      x.moveTo(fx, g.spdTop);
      x.lineTo(fx, g.blkTop + g.blkH);
      x.stroke();
      x.setLineDash([]);
      x.fillStyle = "rgba(43,108,246,.85)";
      x.font = "700 9px -apple-system,'Segoe UI','Microsoft YaHei',sans-serif";
      x.fillText("终点", fx + 3, g.blkTop - 7);
      x.font = `700 ${font}`;
    }

    RP.off = off;
  }

  function rpUpdateRanks(f) {
    const show = RP.rep.horses.map((_, i) => i).filter((i) => !RP.hide.has(i));
    show.sort((a, b) => f[b][0] - f[a][0]);
    const rank = new Map();
    show.forEach((i, k) => rank.set(i, k + 1));
    RP.legend.forEach((L, i) => {
      L.em.textContent = rank.has(i) ? String(rank.get(i)) : "";
    });
  }

  /* 游标层：把静态层贴上去，画一条竖线 + 当前时刻各马的点 + 名次 */
  function rpSync() {
    const ctx = RP.ctx;
    if (!ctx || !RP.rep) return;
    const g = rpGeom();
    ctx.clearRect(0, 0, RP.w, RP.h);
    if (RP.off) ctx.drawImage(RP.off, 0, 0, RP.w, RP.h);

    const xOf = (t) => g.P.l + (clamp(t, 0, RP.tMax) / RP.tMax) * g.innerW;
    const ySpd = (v) => g.spdTop + g.spdH * (1 - clamp(v / RP.vMax, 0, 1));
    const yHp = (hp) => g.hpTop + g.hpH * (1 - clamp(hp / RP.hpMax, 0, 1));

    const f = rpFrameNow();
    const px = xOf(RP.t);

    ctx.strokeStyle = "rgba(28,34,51,.45)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px, g.spdTop);
    ctx.lineTo(px, g.blkTop + g.blkH);
    ctx.stroke();

    RP.rep.horses.forEach((_, i) => {
      if (RP.hide.has(i)) return;
      const c = rpColorOf(i);
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(px, ySpd(f[i][1]), 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px, yHp(f[i][2]), 2.4, 0, Math.PI * 2);
      ctx.fill();
    });

    $("rpTime").textContent = `${RP.t.toFixed(2)}s / ${RP.tMax.toFixed(1)}s`;
    $("rpSeek").value = String(Math.round((RP.t / RP.tMax) * 1000));
    rpUpdateRanks(f);
  }

  function rpResize() {
    const cv = RP.cv;
    if (!cv) return;
    const wrap = cv.parentElement;
    const cssW = Math.max(240, (wrap ? wrap.clientWidth : 720) - 12);
    const cssH = Math.max(280, Math.min(400, Math.round(window.innerHeight * 0.46)));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(cssW * dpr);
    cv.height = Math.round(cssH * dpr);
    cv.style.width = `${cssW}px`;
    cv.style.height = `${cssH}px`;
    RP.w = cssW;
    RP.h = cssH;
    RP.dpr = dpr;
    RP.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rpDrawStatic();
  }

  function rpBuildLegend() {
    const box = $("rpLegend");
    box.innerHTML = "";
    RP.legend = [];
    const seen = new Map();
    RP.rep.horses.forEach((h, i) => {
      let nm = rpName(h);
      const n = (seen.get(nm) || 0) + 1;
      seen.set(nm, n);
      if (n > 1) nm = `${nm}#${n}`;
      const s = el("span");
      s.innerHTML = `<i style="background:${rpColorOf(i)}"></i>${esc(nm)}<em></em>`;
      s.title = `${h.name || ""}${h.code ? `（搭档 ${h.code}）` : ""}`;
      s.onclick = () => {
        // 点图例可以临时藏掉一条线，12 条挤一起时看单匹用
        if (RP.hide.has(i)) RP.hide.delete(i);
        else RP.hide.add(i);
        s.classList.toggle("off", RP.hide.has(i));
        rpDrawStatic();
        rpSync();
      };
      box.appendChild(s);
      RP.legend.push({ span: s, em: s.querySelector("em") });
    });
  }

  function rpSetPlaying(on) {
    RP.playing = on;
    $("rpPlay").textContent = on ? "⏸ 暂停" : "▶ 播放";
    cancelAnimationFrame(RP.raf);
    RP.raf = 0;
    if (on) {
      RP.last = 0;
      RP.raf = requestAnimationFrame(rpTick);
    }
  }

  /* 固定 20 秒放完一整场：曲线要看清，不是按实时 142 秒播 */
  function rpTick(ts) {
    if (!RP.playing) return;
    if (!RP.last) RP.last = ts;
    const dt = Math.min(0.12, (ts - RP.last) / 1000);
    RP.last = ts;
    RP.t = Math.min(RP.tMax, RP.t + (RP.tMax / 20) * dt);
    rpSync();
    if (RP.t >= RP.tMax - 1e-6) {
      rpSetPlaying(false);
      return;
    }
    RP.raf = requestAnimationFrame(rpTick);
  }

  function rpClosePanel() {
    rpSetPlaying(false);
    $("rpLayer").hidden = true;
    RP.off = null;
  }

  function rpOpen(rep, meta) {
    if (!rep || !rep.t || rep.t.length < 2) return;
    RP.rep = rep;
    RP.meta = meta || null;
    RP.tMax = Math.max(0.5, rep.t[rep.t.length - 1] || 1);
    RP.t = 0;
    RP.hide.clear();
    RP.playing = false;

    // 归一化基准：速度取全场最高，体力取全场最高
    let vMax = 1, hpMax = 1;
    for (const row of rep.f) {
      for (const h of row) {
        if (RP_F.spd(h) > vMax) vMax = RP_F.spd(h);
        if (RP_F.hp(h) > hpMax) hpMax = RP_F.hp(h);
      }
    }
    RP.vMax = vMax;
    RP.hpMax = hpMax;

    // 终点时刻：第一名跑到赛道距离的那一帧（meta.distance 是赛道米数）
    RP.finishT = null;
    const dist = Number(meta && meta.distance) || 0;
    if (dist > 0) {
      const win = rep.horses.findIndex((h) => h.rank === 1);
      if (win >= 0) {
        const k = rep.f.findIndex((row) => row[win] && row[win][0] >= dist);
        if (k > 0) RP.finishT = rep.t[k];
      }
    }

    RP.cv = $("rpCanvas");
    RP.ctx = RP.cv.getContext("2d");
    $("rpSub").textContent = [
      meta && meta.courseLabel,
      meta && meta.distance ? `${meta.distance}m` : "",
      `${rep.horses.length} 匹`,
      `第 ${(meta && meta.race) || 1} 场`,
    ]
      .filter(Boolean)
      .join("　");
    $("rpLayer").hidden = false;
    rpBuildLegend();
    rpResize();
    $("rpPlay").textContent = "▶ 播放";
    rpSync();
  }

  function rpBind() {
    $("rpClose").onclick = rpClosePanel;
    $("rpPlay").onclick = () => {
      if (RP.playing) {
        rpSetPlaying(false);
        return;
      }
      if (RP.t >= RP.tMax - 1e-6) RP.t = 0;
      rpSetPlaying(true);
    };
    $("rpSeek").oninput = (e) => {
      rpSetPlaying(false);
      RP.t = (Number(e.target.value) / 1000) * RP.tMax;
      rpSync();
    };
    $("rpLayer").onclick = (e) => {
      if (e.target === $("rpLayer")) rpClosePanel();
    };
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("rpLayer").hidden) rpClosePanel();
    });
    addEventListener("resize", () => {
      if ($("rpLayer").hidden) return;
      rpResize();
      rpSync();
    });
  }

  document.addEventListener("DOMContentLoaded", boot);
})();

/* 在线心跳：只给后台看数字，页面上不显示任何东西 */
(function presence() {
  const KEY = "uma-sid";
  let sid = "";
  try {
    sid = localStorage.getItem(KEY) || "";
    if (!sid) {
      sid = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem(KEY, sid);
    }
  } catch {
    sid = Math.random().toString(36).slice(2, 10);
  }
  const ping = () => {
    if (document.visibilityState === "hidden") return;
    fetch("/api/ping", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sid }),
      keepalive: true,
    }).catch(() => {});
  };
  ping();
  setInterval(ping, 25000);
  addEventListener("pagehide", () => {
    try {
      navigator.sendBeacon("/api/bye", new Blob([JSON.stringify({ sid })], { type: "application/json" }));
    } catch {
      /* 发不出去就算了，后台 70 秒后自己超时 */
    }
  });
})();
