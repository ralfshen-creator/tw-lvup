/*
 * 學習摘要（家長檢視）。首頁和各科都沒有連結到這裡，搜尋引擎也不收錄（noindex）。
 *
 * - 登入用獨立的 Firebase app（名稱 "lvsum"），跟各科站共用的登入狀態分開：
 *   家長在這裡登入、登出，不會把同一台裝置上孩子的登入擠掉。預設只在這個分頁有效（關掉就登出），
 *   勾「保持登入」才會記住。
 * - 綁定：孩子的裝置（孩子已登入）打開 /sync/ 產生 8 碼連線碼 → 這裡輸入 → 寫入 parentLinks/{孩子uid}。
 *   安全規則（jhs/firebase/firestore.rules）只讓 parents 清單裡的人「讀」孩子的紀錄，不能改；
 *   孩子本人讀不到 parentLinks，網站上也沒有任何地方顯示綁定。
 * - 管理者綁定：帳號在 admins/{uid}（只能在 Firebase 主控台建立）時，可以讀帳號清單 directory（學習站登入時自動記下），
 *   直接選孩子綁定，孩子不用做任何事。一般家長帳號讀不到這份清單。
 * - 觀念燈號：把各科的 data/*.js 載入隱藏的 iframe（各自獨立，不會互相蓋掉 window 變數），
 *   用和學習站 js/app.js 相同的規則（conceptState）計算，所以家長看到的燈號和孩子看到的一樣。
 */
(function () {
  "use strict";
  const CFG = window.FIREBASE_CONFIG;
  const SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
  const ROOT = new URL("../", location.href).href;
  const SITES = [
    { id: "ma", name: "數學", stage: "國中", dir: "jhs/Math/" },
    { id: "pc", name: "理化", stage: "國中", dir: "jhs/Science/PhysChem_Learning/" },
    { id: "en", name: "英語", stage: "國中", dir: "jhs/English/" },
    { id: "zh", name: "國文", stage: "國中", dir: "jhs/Chinese/" },
    { id: "so", name: "社會", stage: "國中", dir: "jhs/Social/" },
    { id: "he", name: "健康", stage: "國中", dir: "jhs/Health_PE/Health/" },
    { id: "it", name: "資訊", stage: "國中", dir: "jhs/Technology/Info_Tech/" },
    { id: "esma", name: "數學", stage: "國小", dir: "es/Math/" },
    { id: "essc", name: "自然", stage: "國小", dir: "es/Science/" },
    { id: "esso", name: "社會", stage: "國小", dir: "es/Social/" },
    { id: "esen", name: "英語", stage: "國小", dir: "es/English/" },
    { id: "esch", name: "國語", stage: "國小", dir: "es/Chinese/" }
  ];
  const SITE_BY = {}; SITES.forEach((s, i) => { s.order = i; SITE_BY[s.id] = s; });
  // 有段考範圍和觀念燈號的科目：就算還沒有紀錄也載入，才看得出哪些觀念「還沒練」
  const ALWAYS = ["ma", "pc"];
  const KEYS = ["attempts", "mastery", "wrong", "visits", "read"];
  const LIGHT = {
    none: { icon: "⚪", name: "還沒練" }, weak: { icon: "🔴", name: "要加強" }, mis: { icon: "🔴", name: "有誤解" },
    shaky: { icon: "🟡", name: "還不穩" }, ok: { icon: "🟢", name: "已掌握" }, due: { icon: "🔵", name: "該複習了" }
  };
  const DAY = 864e5;
  const KEEP = "lvsum.keep";
  const MSG = {
    "auth/invalid-email": "電子郵件格式不對。",
    "auth/missing-password": "請輸入密碼。",
    "auth/user-not-found": "電子郵件或密碼不對。",
    "auth/wrong-password": "電子郵件或密碼不對。",
    "auth/invalid-credential": "電子郵件或密碼不對。",
    "auth/invalid-login-credentials": "電子郵件或密碼不對。",
    "auth/email-already-in-use": "這個電子郵件已經註冊過了，請直接登入。",
    "auth/weak-password": "密碼太簡單，請至少 8 個字元。",
    "auth/too-many-requests": "嘗試太多次了，請過幾分鐘再試。",
    "auth/network-request-failed": "連不上網路，請確認網路後再試。",
    "auth/popup-closed-by-user": "登入視窗被關掉了，沒有登入。",
    "auth/cancelled-popup-request": "登入視窗被關掉了，沒有登入。",
    "auth/unauthorized-domain": "這個網址還沒加入 Firebase 的「授權網域」。",
    "auth/account-exists-with-different-credential": "這個電子郵件已經用另一種方式註冊過，請改用原本的方式登入。"
  };
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let auth = null, db = null, user = null, ready = false;
  const S = {
    kids: {}, kid: "", kidsErr: "", data: {}, loading: false,
    view: "dash", open: "", find: null, showMail: false, mailTab: "login", report: "",
    admin: false, dir: null, dirErr: "", dirQ: ""
  };
  const SITE_DATA = {};

  // ---------- 小工具 ----------
  function loadScript(src) {
    return new Promise((ok, bad) => {
      const s = document.createElement("script");
      s.src = src; s.onload = ok; s.onerror = () => bad(new Error("load " + src));
      document.head.appendChild(s);
    });
  }
  const keep = () => { try { return localStorage.getItem(KEEP) === "1"; } catch (e) { return false; } };
  const pad = n => String(n).padStart(2, "0");
  const md = d => `${d.getMonth() + 1}/${d.getDate()}`;
  const hm = d => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;
  const mins = a => Math.min(a.durationSec || 0, 90 * 60) / 60;   // 測驗開著沒做的時間最多算 90 分鐘
  function ago(d) {
    if (!d) return "—";
    const m = Math.round((Date.now() - d.getTime()) / 60000);
    if (m < 1) return "剛剛";
    if (m < 60) return m + " 分鐘前";
    const h = Math.round(m / 60);
    if (h < 24) return h + " 小時前";
    const dd = Math.round(h / 24);
    return dd < 60 ? dd + " 天前" : md(d);
  }
  const subjName = sid => { const s = SITE_BY[sid]; return s ? (s.stage === "國中" ? s.name : s.stage + s.name) : sid; };
  function say(text, bad, where) { const m = $(where || "msg"); if (!m) return; m.className = "msg " + (bad ? "bad" : "ok"); m.textContent = text || ""; }
  const fail = (e, where) => say(MSG[e && e.code] || ("發生錯誤：" + (e && (e.code || e.message) || e)), true, where);

  // ---------- 各科資料：載入到隱藏 iframe ----------
  function loadSiteData(site) {
    return new Promise(async ok => {
      let done = false;
      const finish = v => { if (!done) { done = true; ok(v); } };
      try {
        const dir = ROOT + site.dir;
        const res = await fetch(dir + "index.html", { cache: "no-cache" });
        if (!res.ok) return finish(null);
        const html = await res.text();
        const srcs = Array.from(html.matchAll(/<script src="(data\/[^"<>]+)"/g), m => m[1]);
        if (!srcs.length) return finish(null);
        const f = document.createElement("iframe");
        f.hidden = true; f.tabIndex = -1; f.setAttribute("aria-hidden", "true");
        f.addEventListener("load", () => {
          const w = f.contentWindow;
          if (!w || !w.BUILTIN_QUESTIONS) return finish(null);
          finish({ site: w.SITE || {}, curriculum: w.CURRICULUM || { terms: [] }, concepts: w.CONCEPTS || {},
            conceptOf: typeof w.conceptOf === "function" ? w.conceptOf : null, questions: w.BUILTIN_QUESTIONS || [], exam: w.EXAM_FOCUS || null });
        }, { once: true });
        f.srcdoc = `<!doctype html><meta charset="utf-8"><base href="${esc(dir)}">` + srcs.map(s => `<script src="${esc(s)}"><\/script>`).join("");
        document.body.appendChild(f);
        setTimeout(() => finish(null), 45000);
      } catch (e) { finish(null); }
    });
  }
  const siteData = sid => SITE_DATA[sid] || (SITE_DATA[sid] = loadSiteData(SITE_BY[sid]));

  // ---------- 燈號（與 js/app.js 的 conceptState 相同） ----------
  function conceptState(evs, entry, bank) {
    if (!evs || !evs.length) return { key: "none", n: 0, recent: [], last: "" };
    const last4 = evs.slice(-4), last3 = evs.slice(-3);
    const mastered = last3.length >= 2 && last3.every(e => e.correct && e.conf !== "unsure") &&
      new Set(last3.map(e => e.qid)).size >= Math.min(2, Math.max(1, bank));
    const okN = last4.filter(e => e.correct).length;
    let key;
    if (mastered) key = entry && entry.stage >= 0 && entry.due && new Date(entry.due) <= new Date() ? "due" : "ok";
    else if (last4.some(e => !e.correct && e.conf === "sure")) key = "mis";
    else if (okN * 2 < last4.length) key = "weak";
    else key = "shaky";
    return { key, n: evs.length, recent: evs.slice(-5), last: evs[evs.length - 1].date };
  }

  function chapterMap(cur) {
    const out = {}; let i = 0;
    ((cur && cur.terms) || []).forEach(t => (t.chapters || []).forEach(c => {
      out[c.id] = { id: c.id, order: i++, label: (t.short || t.name || "") + " " + (c.no || "") + " " + (c.title || ""), title: c.title || "" };
    }));
    return out;
  }

  function analyzeSite(sid, K, D) {
    const atts = (Array.isArray(K.attempts) ? K.attempts : []).filter(a => a && a.date)
      .slice().sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
    const res = { sid, atts, wrongN: Object.keys(K.wrong || {}).length, visits: K.visits || {}, D, state: {}, info: {}, chapters: {}, unsure: {} };
    if (!D) return res;
    const byId = {};
    Array.from(D.questions || []).forEach(q => { if (q && q.id) byId[q.id] = q; });
    const memo = {};
    const cidOf = q => {
      if (!(q.id in memo)) { let c = null; try { c = D.conceptOf ? D.conceptOf(q) : null; } catch (e) { c = null; } memo[q.id] = c ? c.id : ""; }
      return memo[q.id];
    };
    Object.keys(D.concepts || {}).forEach(ch => Array.from(D.concepts[ch] || []).forEach(c => {
      res.info[c.id] = { id: c.id, name: c.name, pitfall: c.pitfall || "", sec: c.sec, chapter: ch };
    }));
    const bank = {};
    Object.keys(byId).forEach(id => { const q = byId[id]; if (q.supplement) return; const c = cidOf(q); if (c) (bank[c] = bank[c] || new Set()).add(id); });
    const ev = {}, since = Date.now() - 14 * DAY;
    atts.forEach(a => (Array.isArray(a.details) ? a.details : []).forEach(d => {
      const q = byId[d.qid]; if (!q) return;
      const c = cidOf(q); if (!c) return;
      (ev[c] = ev[c] || []).push({ qid: d.qid, correct: !!d.correct, conf: d.conf || "", date: a.date });
      // 最近 14 天「答對但沒把握」：可能是猜對的
      if (d.correct && d.conf === "unsure" && new Date(a.date).getTime() >= since) res.unsure[c] = (res.unsure[c] || 0) + 1;
    }));
    const m = K.mastery || {};
    Object.keys(res.info).forEach(cid => { res.state[cid] = conceptState(ev[cid], m[cid], bank[cid] ? bank[cid].size : 0); });
    res.chapters = chapterMap(D.curriculum);
    return res;
  }

  function analyzeKid(data) {
    if (data.an) return data.an;
    const an = {};
    const ids = new Set(Object.keys(data.keys).concat(Object.keys(data.site)));
    ids.forEach(sid => { if (SITE_BY[sid]) an[sid] = analyzeSite(sid, data.keys[sid] || {}, data.site[sid] || null); });
    return (data.an = an);
  }

  // ---------- 讀孩子的紀錄 ----------
  async function loadKid(kid, force) {
    if (!kid) return;
    if (S.data[kid] && !force) return render();
    S.loading = true; render();
    const out = { at: new Date(), sites: {}, keys: {}, site: {}, err: "" };
    try {
      const base = db.collection("users").doc(kid).collection("sites");
      const snap = await base.get();
      snap.docs.forEach(d => { const u = d.data().updated; out.sites[d.id] = { updated: u && u.toDate ? u.toDate() : null }; });
      await Promise.all(Object.keys(out.sites).map(async sid => {
        const k = {};
        await Promise.all(KEYS.map(async key => {
          try {
            const doc = await base.doc(sid).collection("keys").doc(key).get();
            if (doc.exists && typeof doc.data().v === "string") k[key] = JSON.parse(doc.data().v);
          } catch (e) { /* 單筆讀不到不影響其他 */ }
        }));
        out.keys[sid] = k;
      }));
      const need = new Set(ALWAYS);
      Object.keys(out.keys).forEach(sid => { if (SITE_BY[sid] && (out.keys[sid].attempts || []).length) need.add(sid); });
      await Promise.all(Array.from(need).map(async sid => { out.site[sid] = await siteData(sid); }));
    } catch (e) { out.err = e.code || e.message || String(e); }
    S.data[kid] = out; S.loading = false;
    render();
  }

  async function loadKids() {
    S.kidsErr = "";
    try { S.admin = (await db.collection("admins").doc(user.uid).get()).exists; } catch (e) { S.admin = false; }
    try {
      const d = await db.collection("parentOf").doc(user.uid).get();
      S.kids = (d.exists && d.data().kids) || {};
    } catch (e) { S.kids = {}; S.kidsErr = e.code || e.message; }
    const ids = Object.keys(S.kids);
    let want = ""; try { want = sessionStorage.getItem("lvsum.kid") || ""; } catch (e) { /* ignore */ }
    S.kid = ids.indexOf(want) >= 0 ? want : (ids[0] || "");
    S.view = ids.length ? "dash" : "link";
    render();
    if (S.admin) loadDir();
    if (S.kid) loadKid(S.kid);
  }

  // 帳號清單（只有管理者讀得到）：最近上線的排前面
  async function loadDir() {
    S.dirErr = "";
    try {
      const snap = await db.collection("directory").get();
      S.dir = snap.docs.map(d => {
        const v = d.data() || {};
        return { uid: d.id, name: String(v.name || ""), email: String(v.email || ""), t: v.t && v.t.toDate ? v.t.toDate() : null };
      }).sort((a, b) => (b.t || 0) - (a.t || 0));
    } catch (e) { S.dir = null; S.dirErr = e.code || e.message || String(e); }
    if (S.view === "link" || !S.kid) render();
  }

  function pick(uid) {
    const d = (S.dir || []).find(x => x.uid === uid); if (!d) return;
    S.find = { admin: true, child: uid, code: "", name: d.name ? `${d.name}（${d.email}）` : (d.email || "（沒有名稱）") };
    render();
    const n = $("kidName"); if (n) n.scrollIntoView({ block: "center" });
  }

  // ---------- 綁定 ----------
  async function findCode() {
    const code = ($("code").value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (code.length !== 8) return say("連線碼是 8 個英文字母或數字。", true);
    say("查詢中…");
    try {
      const d = await db.collection("bindCodes").doc(code).get();
      if (!d.exists) throw { code: "permission-denied" };
      const v = d.data();
      if (v.child === user.uid) return say("這組碼是用你自己現在登入的帳號產生的。請在孩子已登入的裝置上產生。", true);
      S.find = { code, child: v.child, name: v.name || "（沒有名稱）" };
      render();
    } catch (e) {
      if (e.code === "permission-denied") say("找不到這組連線碼：可能打錯、超過 15 分鐘，或已經按了「完成」。請在孩子的裝置重新產生一組。", true);
      else fail(e);
    }
  }

  async function bind() {
    const f = S.find; if (!f) return;
    const name = (($("kidName") && $("kidName").value) || "").trim().slice(0, 20) || defaultName(f.name);
    const btn = document.querySelector('[data-a="bind"]'); if (btn) btn.disabled = true;
    try {
      const link = { parents: firebase.firestore.FieldValue.arrayUnion(user.uid) };
      if (f.code) link.code = f.code;   // 管理者從清單綁定時沒有連線碼
      await db.collection("parentLinks").doc(f.child).set(link, { merge: true });
      await db.collection("parentOf").doc(user.uid).set({ kids: { [f.child]: { name, at: new Date().toISOString() } } }, { merge: true });
      S.kids[f.child] = { name, at: new Date().toISOString() };
      S.kid = f.child; S.find = null; S.view = "dash";
      try { sessionStorage.setItem("lvsum.kid", f.child); } catch (e) { /* ignore */ }
      delete S.data[f.child];
      render();
      loadKid(f.child, true);
    } catch (e) {
      if (btn) btn.disabled = false;
      const where = f.admin ? "amsg" : "msg";
      if (e.code === "permission-denied") say(f.admin ? "綁定失敗：雲端拒絕。請確認 Firebase 規則已經更新、你的帳號在 admins 裡。" : "綁定失敗：連線碼可能剛好過期，請重新產生一組再試。", true, where);
      else fail(e, where);
    }
  }
  const defaultName = n => String(n || "").replace(/（.*$/, "").replace(/@.*$/, "").slice(0, 20) || "孩子";

  async function unbind(kid) {
    const k = S.kids[kid]; if (!k) return;
    if (!confirm(`解除綁定「${k.name}」？\n解除後就看不到這個帳號的紀錄，要再看需要重新綁定。孩子那邊不會收到任何通知。`)) return;
    const ref = db.collection("parentLinks").doc(kid);
    try {
      const d = await ref.get();
      if (d.exists) {
        const ps = d.data().parents || [];
        if (ps.length <= 1) await ref.delete();
        else await ref.update({ parents: firebase.firestore.FieldValue.arrayRemove(user.uid) });
      }
    } catch (e) { if (e.code !== "permission-denied") return fail(e); }
    try { await db.collection("parentOf").doc(user.uid).update({ ["kids." + kid]: firebase.firestore.FieldValue.delete() }); } catch (e) { return fail(e); }
    delete S.kids[kid]; delete S.data[kid];
    const ids = Object.keys(S.kids);
    S.kid = ids[0] || ""; S.view = ids.length ? "dash" : "link";
    render();
    if (S.kid) loadKid(S.kid);
  }

  async function rename(kid) {
    const k = S.kids[kid]; if (!k) return;
    const n = (prompt("顯示名稱（只有你看得到）", k.name) || "").trim().slice(0, 20);
    if (!n || n === k.name) return;
    try {
      await db.collection("parentOf").doc(user.uid).update({ ["kids." + kid + ".name"]: n });
      k.name = n; render();
    } catch (e) { fail(e); }
  }

  // ---------- 畫面 ----------
  function renderTop() {
    const who = $("who"), acts = $("topActs");
    if (!user) { who.textContent = ""; acts.innerHTML = ""; return; }
    who.textContent = user.email || user.displayName || "已登入";
    const dash = S.view === "dash" && S.kid && S.data[S.kid] && !S.loading;
    acts.innerHTML = (dash ? `<button class="btn s" type="button" data-a="reload">↻ 重新整理</button><button class="btn s y" type="button" data-a="report">複製週報</button>` : "") +
      `<button class="btn s" type="button" data-a="logout">登出</button>`;
  }

  function render() {
    renderTop();
    const main = $("main");
    if (!(CFG && CFG.apiKey)) { main.innerHTML = `<div class="card">這個網站沒有開啟雲端同步。</div>`; return; }
    if (!ready) { main.innerHTML = `<div class="loading">載入中…</div>`; return; }
    if (!user) { main.innerHTML = loginView(); return; }
    if (S.view === "link" || !S.kid) {
      main.innerHTML = kidBar() + (S.admin ? adminCard() : "") + linkView();
      const c = $("code"); if (c && !S.admin && !S.find && !matchMedia("(pointer: coarse)").matches) c.focus({ preventScroll: true });
      return;
    }
    main.innerHTML = kidBar() + dashView();
  }

  function loginView() {
    const reg = S.mailTab === "register";
    return `<section class="card" style="max-width:520px">
  <h2>登入</h2>
  <p class="muted">請用你自己的帳號登入。</p>
  <div class="acts"><button class="btn y" type="button" data-a="google">用 Google 登入</button><button class="btn" type="button" data-a="mail">用電子郵件</button></div>
  <form id="mailForm" ${S.showMail ? "" : "hidden"} style="margin-top:8px">
    <label class="f" for="mEmail">電子郵件</label><input type="email" id="mEmail" autocomplete="username" required>
    <label class="f" for="mPw">${reg ? "密碼（至少 8 個字元）" : "密碼"}</label><input type="password" id="mPw" autocomplete="${reg ? "new-password" : "current-password"}" required>
    ${reg ? `<label class="f" for="mPw2">再輸入一次密碼</label><input type="password" id="mPw2" autocomplete="new-password" required>` : ""}
    <div class="acts" style="margin-top:10px"><button class="btn y" type="submit">${reg ? "註冊" : "登入"}</button>${reg ? "" : `<button class="btn s" type="button" data-a="reset">忘記密碼</button>`}</div>
    <p class="small muted" style="margin:6px 0 0">${reg ? `已經有帳號了？<a href="#" data-a="tab-login">登入</a>` : `還沒有帳號？<a href="#" data-a="tab-register">註冊一個</a>`}</p>
  </form>
  <label class="small" style="display:flex;gap:6px;align-items:center;margin-top:12px"><input type="checkbox" id="keep" ${keep() ? "checked" : ""}> 在這台裝置保持登入（只在自己的手機、電腦勾選）</label>
  <p class="msg" id="msg"></p>
</section>`;
  }

  function kidBar() {
    const ids = Object.keys(S.kids);
    if (!ids.length) return "";
    if (ids.length === 1 && S.view === "dash") return "";
    return `<div class="kids" style="margin-bottom:12px">${ids.map(id => `<button class="btn s${id === S.kid && S.view === "dash" ? " on" : ""}" type="button" data-a="kid" data-k="${esc(id)}">${esc(S.kids[id].name)}</button>`).join("")}
      ${S.view === "link" ? "" : `<button class="btn s" type="button" data-a="link">＋ 綁定</button>`}</div>`;
  }

  const confirmBlock = f => `<div class="ask" style="margin-top:12px"><div>${f.admin ? "選擇的帳號" : "找到帳號"}：<b style="overflow-wrap:anywhere">${esc(f.name)}</b></div>
    <label class="f" for="kidName">顯示名稱（只有你看得到）</label><input type="text" id="kidName" maxlength="20" value="${esc(defaultName(f.name))}" style="max-width:260px">
    <div class="acts" style="margin-top:8px"><button class="btn y" type="button" data-a="bind">綁定這個帳號</button><button class="btn" type="button" data-a="unfind">取消</button></div></div>`;

  function dirRows() {
    const q = S.dirQ.trim().toLowerCase();
    const list = S.dir.filter(d => d.uid !== user.uid && (!q || (d.name + " " + d.email).toLowerCase().indexOf(q) >= 0));
    if (!list.length) return `<li class="small muted">${S.dir.some(d => d.uid !== user.uid) ? "找不到符合的帳號。" : "清單上還沒有帳號。請孩子用自己的帳號登入任一科學習站（平常練習時就會自動記下），再回來按「重新整理清單」。"}</li>`;
    return list.slice(0, 40).map(d => `<li><div class="acts" style="justify-content:space-between;flex-wrap:nowrap"><span style="min-width:0;overflow-wrap:anywhere"><b>${esc(d.name || d.email.split("@")[0] || "（沒有名稱）")}</b>
      <span class="small muted">${esc(d.email)}・${d.t ? ago(d.t) + "上線" : "—"}</span></span>
      ${S.kids[d.uid] ? `<span class="small muted" style="white-space:nowrap">已綁定</span>` : `<button class="btn s" type="button" data-a="pick" data-k="${esc(d.uid)}" style="white-space:nowrap">選這個</button>`}</div></li>`).join("") +
      (list.length > 40 ? `<li class="small muted">還有 ${list.length - 40} 個帳號，請用搜尋縮小範圍。</li>` : "");
  }

  function adminCard() {
    const f = S.find && S.find.admin ? S.find : null;
    return `<section class="card" style="max-width:640px">
  <h2>從帳號清單選孩子</h2>
  <p class="small muted" style="margin:0 0 8px">你的帳號是網站管理者，可以直接選孩子的帳號綁定，孩子不用做任何事、也不會收到通知。這份清單只有管理者看得到。
  帳號要先登入過任一科學習站才會出現（之後每天記一次最後上線時間）。</p>
  ${S.dirErr ? `<p class="msg bad">讀不到帳號清單（${esc(S.dirErr)}）。請確認 Firebase 規則已經更新。</p>` : ""}
  ${S.dir ? `<div class="acts"><input type="search" id="dirQ" placeholder="搜尋名稱或電子郵件" value="${esc(S.dirQ)}" autocomplete="off" aria-label="搜尋帳號" style="max-width:300px"><button class="btn s" type="button" data-a="dirload">重新整理清單</button></div>
  <ul class="plain" id="dirList" style="margin-top:6px">${dirRows()}</ul>` : S.dirErr ? `<button class="btn s" type="button" data-a="dirload">再試一次</button>` : `<p class="muted">清單載入中…</p>`}
  ${f ? confirmBlock(f) : ""}
  <p class="msg" id="amsg"></p>
</section>`;
  }

  function linkView() {
    const host = new URL("sync/", ROOT);
    const syncUrl = host.host + host.pathname;
    const f = S.find && !S.find.admin ? S.find : null;
    return `<section class="card" style="max-width:640px">
  <h2>${S.admin ? "或：用連線碼綁定" : "綁定孩子的帳號"}</h2>
  ${S.kidsErr ? `<p class="msg bad">讀不到綁定資料（${esc(S.kidsErr)}）。如果是第一次使用，請先依「設定說明」更新 Firebase 規則。</p>` : ""}
  <ol style="padding-left:22px;margin:0 0 10px">
    <li>拿孩子平常練習用的手機或平板，確認孩子是<b>登入狀態</b>（LVUP 首頁右上角顯示 💾 和帳號名稱）。</li>
    <li>在那台裝置的瀏覽器打開 <code class="u">${esc(syncUrl)}</code>，按「產生連線碼」。</li>
    <li>在下面輸入那 8 個字，按「查詢」，確認帳號後按「綁定」。</li>
    <li>綁好後，在孩子的裝置按「完成」、關掉那一頁，並到瀏覽紀錄把它刪掉。</li>
  </ol>
  <div class="acts"><input type="text" id="code" class="codeIn" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="例如 AB3K 9XQ2" aria-label="連線碼">
    <button class="btn y" type="button" data-a="find">查詢</button></div>
  ${f ? confirmBlock(f) : ""}
  <p class="msg" id="msg"></p>
  ${S.admin ? "" : `<details style="margin-top:10px"><summary>為什麼要用連線碼，不能直接選帳號？</summary>
    <p class="small muted" style="margin:6px 0 0">同學也在用這個網站。為了保護每個人的紀錄，一般家長帳號看不到帳號清單；只有在孩子已登入的裝置上產生的連線碼（15 分鐘內有效）才能綁定。
    綁定後孩子的畫面不會有任何改變或通知，孩子的帳號也讀不到綁定資料；家長帳號只能看、不能改孩子的紀錄。</p></details>
  <details style="margin-top:6px"><summary>不想讓孩子操作？（網站管理者）</summary>
    <p class="small muted" style="margin:6px 0 4px">網站管理者可以不用連線碼，直接從帳號清單選孩子。要先在 Firebase 主控台把你的帳號 ID 加進 <code>admins</code>（步驟見設定說明），加好後重新整理這一頁。你的帳號 ID：</p>
    <div class="acts"><code class="u" id="myUid" style="user-select:all">${esc(user.uid)}</code><button class="btn s" type="button" data-a="copyuid">複製</button></div></details>`}
  ${Object.keys(S.kids).length ? `<p style="margin:10px 0 0"><a href="#" data-a="back">← 回到摘要</a></p>` : ""}
</section>`;
  }

  // 整理儀表板要用的數字
  function summarize(data) {
    const an = analyzeKid(data);
    const now = Date.now();
    const all = [];
    Object.keys(an).forEach(sid => an[sid].atts.forEach(a => all.push({ sid, a, t: new Date(a.date).getTime() })));
    all.sort((x, y) => x.t - y.t);
    const wk = all.filter(x => now - x.t < 7 * DAY), prev = all.filter(x => now - x.t >= 7 * DAY && now - x.t < 14 * DAY);
    const sum = (list, f) => list.reduce((s, x) => s + (f(x) || 0), 0);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today.getTime() - i * DAY), k = dayKey(d);
      days.push({ d, k, q: sum(all.filter(x => dayKey(new Date(x.t)) === k), x => x.a.total) });
    }
    const activeDays = new Set(wk.map(x => dayKey(new Date(x.t))));
    let readN = 0;
    Object.keys(an).forEach(sid => Object.keys(an[sid].visits || {}).forEach(ch => {
      const v = an[sid].visits[ch]; if (v && v.last && now - new Date(v.last).getTime() < 7 * DAY) readN++;
    }));
    // 各科
    const rows = Object.keys(an).filter(sid => data.sites[sid] || an[sid].atts.length).map(sid => {
      const a = an[sid], w = wk.filter(x => x.sid === sid);
      const last = a.atts.length ? new Date(a.atts[a.atts.length - 1].date) : null;
      return { sid, q: sum(w, x => x.a.total), ok: sum(w, x => x.a.correct), last, wrongN: a.wrongN, synced: data.sites[sid] && data.sites[sid].updated };
    }).sort((x, y) => (y.q - x.q) || ((y.last ? y.last.getTime() : 0) - (x.last ? x.last.getTime() : 0)) || (SITE_BY[x.sid].order - SITE_BY[y.sid].order));
    // 需要注意的觀念
    const flagged = { mis: [], weak: [], due: [], unsure: [] };
    Object.keys(an).forEach(sid => {
      const a = an[sid];
      Object.keys(a.state).forEach(cid => {
        const st = a.state[cid], inf = a.info[cid];
        if (flagged[st.key]) flagged[st.key].push({ sid, cid, st, inf, a });
        if (a.unsure[cid]) flagged.unsure.push({ sid, cid, st, inf, a, n: a.unsure[cid] });
      });
    });
    ["mis", "weak", "due", "unsure"].forEach(k => flagged[k].sort((x, y) => (y.st.last || "") < (x.st.last || "") ? -1 : 1));
    // 段考範圍
    const exams = [];
    Object.keys(an).forEach(sid => {
      const D = an[sid].D; if (!D || !D.exam || !Array.isArray(D.exam.chapters)) return;
      const chs = Array.from(D.exam.chapters).map(ch => ({ ch, label: (an[sid].chapters[ch] || {}).label || ch,
        list: Object.keys(an[sid].info).filter(cid => an[sid].info[cid].chapter === ch).map(cid => ({ cid, inf: an[sid].info[cid], st: an[sid].state[cid] })) }));
      exams.push({ sid, title: D.exam.title || "段考範圍", chs });
    });
    exams.sort((x, y) => SITE_BY[x.sid].order - SITE_BY[y.sid].order);
    return { an, all, wk, prev, days, activeDays, readN, rows, flagged, exams,
      q: sum(wk, x => x.a.total), ok: sum(wk, x => x.a.correct), pq: sum(prev, x => x.a.total), min: Math.round(sum(wk, x => mins(x.a))) };
  }

  const marks = st => (st.recent || []).map(e => `${e.correct ? "✔" : "✘"}${e.conf === "unsure" ? "?" : !e.correct && e.conf === "sure" ? "!" : ""}`).join(" ");
  const chLabel = (it) => ((it.a && it.a.chapters[it.inf.chapter]) || {}).label || it.inf.chapter;
  function lessonUrl(sid, inf) {
    const s = SITE_BY[sid];
    return ROOT + s.dir + "index.html#/lesson/" + encodeURIComponent(inf.chapter) + (inf.sec != null ? "?sec=" + inf.sec : "");
  }
  function chip(it, extra) {
    const L = LIGHT[it.st.key] || LIGHT.none;
    return `<span class="chip" title="${esc(L.name + (it.inf.pitfall ? "｜常見錯誤：" + it.inf.pitfall : ""))}"><span>${L.icon}</span><span class="nm">${esc(it.inf.name)}</span>${extra || (it.st.n ? `<span class="mk">${marks(it.st)}</span>` : "")}</span>`;
  }
  function countBar(list) {
    const c = { ok: 0, due: 0, shaky: 0, bad: 0, none: 0 };
    list.forEach(x => { const k = x.st.key; c[k === "weak" || k === "mis" ? "bad" : k]++; });
    const n = list.length || 1;
    return { c, html: `<div class="bar">${["ok", "due", "shaky", "bad"].map(k => c[k] ? `<i class="${k}" style="width:${c[k] * 100 / n}%"></i>` : "").join("")}</div>
      <div class="small muted">🟢 已掌握 ${c.ok}　🔵 該複習 ${c.due}　🟡 還不穩 ${c.shaky}　🔴 要加強 ${c.bad}　⚪ 還沒練 ${c.none}</div>` };
  }

  // 今晚可以問的題目：有誤解 → 要加強 → 猜對 → 該複習
  function askList(F) {
    const out = [], seen = new Set();
    const add = (it, why, q) => { if (out.length >= 3 || seen.has(it.sid + it.cid)) return; seen.add(it.sid + it.cid); out.push({ it, why, q }); };
    F.mis.forEach(it => add(it, "最近很有把握卻答錯，可能有誤解", `請孩子用自己的話說說：「${it.inf.name}」要注意什麼？`));
    F.weak.forEach(it => add(it, "最近答錯比較多", `請孩子講一題「${it.inf.name}」給你聽，從頭說明怎麼做。`));
    F.unsure.forEach(it => add(it, "答對了但沒把握，可能是猜的", `問孩子：「${it.inf.name}」這類題目，為什麼要這樣選？`));
    F.due.forEach(it => add(it, "之前學會了，該複習了", `問問看還記不記得：「${it.inf.name}」的重點是什麼？`));
    return out;
  }

  function dashView() {
    const data = S.data[S.kid];
    if (S.loading || !data) return `<div class="loading">讀取${esc((S.kids[S.kid] || {}).name || "")}的紀錄中…（第一次要載入各科題庫，約幾秒鐘）</div>`;
    if (data.err) {
      return `<section class="card"><h2>讀不到紀錄</h2><p class="msg bad">${esc(data.err)}</p>
        <p class="muted">可能是綁定已被解除，或 Firebase 規則還沒更新。可以重新整理，或用連線碼重新綁定。</p>
        <div class="acts"><button class="btn" type="button" data-a="reload">重新整理</button><button class="btn" type="button" data-a="link">重新綁定</button></div></section>` + manageCard();
    }
    const R = summarize(data);
    const name = (S.kids[S.kid] || {}).name || "孩子";
    const anyData = Object.keys(data.sites).length > 0;
    const lastSync = Object.keys(data.sites).map(s => data.sites[s].updated).filter(Boolean).sort((a, b) => b - a)[0] || null;
    let h = "";

    // 最近 7 天
    const maxQ = Math.max(1, ...R.days.map(d => d.q));
    h += `<section class="card"><h2>${esc(name)}・最近 7 天 <span class="sub">讀取於 ${hm(data.at)}｜最後同步 ${ago(lastSync)}</span></h2>
  ${anyData ? "" : `<p class="msg bad">雲端還沒有這個帳號的紀錄。孩子要在<b>登入狀態</b>下練習，紀錄才會同步過來（首頁右上角顯示 💾 帳號名稱）。</p>`}
  <div class="tiles">
    <div class="tile"><b>${R.activeDays.size} 天</b><span>有練習（共 7 天）</span></div>
    <div class="tile"><b>${R.q} 題</b><span>上週 ${R.pq} 題</span></div>
    <div class="tile"><b>${R.q ? pct(R.ok, R.q) + "%" : "—"}</b><span>答對率</span></div>
    <div class="tile"><b>${R.min} 分</b><span>測驗時間（約）</span></div>
  </div>
  <div class="days">${R.days.map((d, i) => `<div class="day${d.q ? (d.q * 2 > maxQ ? " l2" : " l1") : ""}${i === 6 ? " today" : ""}" title="${md(d.d)}：${d.q} 題">${"日一二三四五六"[d.d.getDay()]}<b>${d.q || "·"}</b></div>`).join("")}</div>
  ${R.readN ? `<p class="small muted" style="margin:8px 0 0">這 7 天還打開過 ${R.readN} 章的課文重點。</p>` : ""}
</section>`;

    // 今晚可以問 ＋ 需要注意
    const asks = askList(R.flagged), F = R.flagged;
    const flagBlock = (title, list, extra) => list.length ? `<h3>${title}</h3><div class="chips">${list.slice(0, 8).map(it => chip(it, extra ? extra(it) : "")).join("")}${list.length > 8 ? `<span class="muted small">…還有 ${list.length - 8} 個</span>` : ""}</div>` : "";
    h += `<div class="grid2">
<section class="card"><h2>今晚可以問問看</h2>
  ${asks.length ? asks.map(x => `<div class="ask"><div class="small muted">${esc(subjName(x.it.sid))}・${esc(chLabel(x.it))}｜${esc(x.why)}</div>
    <div class="q">${esc(x.q)}</div>
    <details><summary>家長參考（常見錯誤）</summary><div class="small">${esc(x.it.inf.pitfall || "（這個觀念沒有整理常見錯誤）")}</div>
    <a class="small" href="${esc(lessonUrl(x.it.sid, x.it.inf))}" target="_blank" rel="noopener noreferrer">看課文這一節 ↗</a></details></div>`).join("")
        : `<p class="muted">${R.all.length ? "目前沒有特別需要追問的觀念。可以請孩子挑一章，講給你聽他學到什麼。" : "還沒有作答紀錄。"}</p>`}
  <p class="small muted" style="margin:6px 0 0">用聊天的方式問，聽孩子怎麼想；講得出來，才是真的懂。</p>
</section>
<section class="card"><h2>需要注意</h2>
  ${flagBlock("🔴 有誤解（有把握卻答錯）", F.mis)}
  ${flagBlock("🔴 要加強", F.weak)}
  ${flagBlock("🟡 答對但沒把握（最近 14 天，可能是猜的）", F.unsure, it => `<span class="mk">×${it.n}</span>`)}
  ${flagBlock("🔵 該複習了（間隔複習到期）", F.due)}
  ${F.mis.length + F.weak.length + F.unsure.length + F.due.length ? `<p class="small muted" style="margin:8px 0 0">✔ 答對　✘ 答錯　? 沒把握　! 有把握卻答錯（最近 5 次，舊→新）。把滑鼠移到觀念上可看常見錯誤。</p>`
        : `<p class="muted">${R.all.length ? "目前沒有亮紅燈或該複習的觀念 👍" : "還沒有作答紀錄。"}</p>`}
</section></div>`;

    // 段考準備度
    if (R.exams.length) {
      h += `<section class="card"><h2>段考準備度</h2>${R.exams.map(ex => {
        const all = [].concat(...ex.chs.map(c => c.list));
        return `<h3>${esc(subjName(ex.sid))}・${esc(ex.title)}</h3>${countBar(all).html}
          ${ex.chs.map(c => `<div style="margin-top:8px"><div class="small"><b>${esc(c.label)}</b></div>
            <div class="chips" style="margin-top:4px">${c.list.length ? c.list.map(x => chip({ st: x.st, inf: x.inf })).join("") : `<span class="muted small">（這章還沒有觀念對照）</span>`}</div></div>`).join("")}`;
      }).join("")}
      <p class="small muted" style="margin:10px 0 0">🟢 已掌握：最近 3 次都答對、有把握，而且是不同題目。燈號規則和孩子在網站上看到的一樣。</p></section>`;
    }

    // 各科
    if (R.rows.length) {
      h += `<section class="card"><h2>各科 <span class="sub">點一科看各章觀念</span></h2>
  <table class="tbl"><thead><tr><th>科目</th><th class="n">7 天題數</th><th class="n">答對率</th><th class="n">最後練習</th><th class="n hide-sm">錯題本</th></tr></thead><tbody>
  ${R.rows.map(r => `<tr class="click" data-a="open" data-s="${esc(r.sid)}"><td>${S.open === r.sid ? "▾" : "▸"} ${esc(subjName(r.sid))}</td><td class="n">${r.q}</td><td class="n">${r.q ? pct(r.ok, r.q) + "%" : "—"}</td><td class="n">${ago(r.last)}</td><td class="n hide-sm">${r.wrongN} 題</td></tr>
    ${S.open === r.sid ? `<tr><td colspan="5">${siteDetail(R.an[r.sid])}</td></tr>` : ""}`).join("")}
  </tbody></table></section>`;
    }

    // 最近練習
    const recent = R.all.slice(-10).reverse();
    if (recent.length) {
      h += `<section class="card"><h2>最近練習</h2><ul class="plain">${recent.map(x => {
        const a = x.a, d = new Date(x.t);
        return `<li><div class="acts" style="justify-content:space-between;gap:4px 10px"><span><b>${esc(subjName(x.sid))}</b>　${esc(a.title || "")}</span>
          <span class="small">${a.correct}/${a.total}（${pct(a.correct, a.total)}%）</span></div>
          <div class="small muted">${md(d)}（${"日一二三四五六"[d.getDay()]}）${hm(d)}｜${a.mode === "exam" ? "考試模式" : "練習模式"}｜${Math.max(1, Math.round(mins(a)))} 分鐘${a.timeUp ? "｜時間到" : ""}</div></li>`;
      }).join("")}</ul></section>`;
    }

    if (S.report) h += `<section class="card"><h2>週報文字</h2><p class="small muted">複製不成功時，可以手動全選下面的文字複製。</p><textarea id="reportText" style="width:100%;min-height:220px;font:inherit;font-size:14px" readonly>${esc(S.report)}</textarea></section>`;
    h += manageCard();
    h += `<p class="small muted">只看得到孩子<b>登入時</b>的紀錄；沒登入時做的題目只存在那台裝置。自行匯入的考古題不列入觀念燈號。</p>`;
    return h;
  }

  function siteDetail(a) {
    if (!a) return "";
    const s = SITE_BY[a.sid];
    let h = "";
    if (a.D) {
      const byCh = {};
      Object.keys(a.state).forEach(cid => { if (a.state[cid].n) (byCh[a.info[cid].chapter] = byCh[a.info[cid].chapter] || []).push(cid); });
      const chs = Object.keys(byCh).sort((x, y) => ((a.chapters[x] || {}).order || 0) - ((a.chapters[y] || {}).order || 0));
      h += chs.length ? chs.map(ch => {
        const list = Object.keys(a.info).filter(cid => a.info[cid].chapter === ch).map(cid => ({ st: a.state[cid], inf: a.info[cid] }));
        return `<div style="margin:6px 0 10px"><div class="small"><b>${esc((a.chapters[ch] || {}).label || ch)}</b></div><div class="chips" style="margin-top:4px">${list.map(x => chip(x)).join("")}</div></div>`;
      }).join("") : `<p class="muted small">還沒有對應到觀念的作答紀錄。</p>`;
    } else if (a.atts.length) {
      h += `<p class="muted small">這一科的題庫載入不了，只列出作答紀錄。</p>`;
    }
    h += `<div class="acts small"><a class="btn s" href="${esc(ROOT + s.dir + "index.html")}" target="_blank" rel="noopener noreferrer">打開${esc(subjName(a.sid))}學習站 ↗</a><span class="muted">錯題本 ${a.wrongN} 題</span></div>`;
    return h;
  }

  function manageCard() {
    const ids = Object.keys(S.kids);
    return `<section class="card"><h2>綁定管理</h2><ul class="plain">${ids.map(id => `<li><div class="acts" style="justify-content:space-between"><span><b>${esc(S.kids[id].name)}</b> <span class="small muted">綁定於 ${S.kids[id].at ? md(new Date(S.kids[id].at)) : "—"}</span></span>
      <span class="acts"><button class="btn s" type="button" data-a="rename" data-k="${esc(id)}">改名</button><button class="btn s" type="button" data-a="unbind" data-k="${esc(id)}">解除綁定</button></span></div></li>`).join("")}</ul>
      <div class="acts" style="margin-top:8px"><button class="btn s" type="button" data-a="link">＋ 綁定另一個孩子</button></div>
      <p class="small muted" style="margin:8px 0 0">爸爸、媽媽可以各用自己的帳號綁定同一個孩子（最多 4 位）。家長帳號只能看、不能改孩子的紀錄。</p></section>`;
  }

  // ---------- 週報文字 ----------
  function reportText() {
    const data = S.data[S.kid]; if (!data) return "";
    const R = summarize(data), name = (S.kids[S.kid] || {}).name || "孩子";
    const today = new Date(), start = new Date(today.getTime() - 6 * DAY);
    const L = [`【LVUP 學習週報】${name}　${md(start)}–${md(today)}`];
    L.push(`練習 ${R.activeDays.size} 天，作答 ${R.q} 題（上週 ${R.pq} 題）${R.q ? `，答對 ${pct(R.ok, R.q)}%` : ""}，測驗約 ${R.min} 分鐘。`);
    R.rows.filter(r => r.q).forEach(r => L.push(`・${subjName(r.sid)}：${r.q} 題，答對 ${pct(r.ok, r.q)}%`));
    const names = list => list.slice(0, 6).map(it => `${subjName(it.sid)}「${it.inf.name}」`).join("、") + (list.length > 6 ? ` 等 ${list.length} 個` : "");
    if (R.flagged.mis.length) L.push(`有誤解：${names(R.flagged.mis)}`);
    if (R.flagged.weak.length) L.push(`要加強：${names(R.flagged.weak)}`);
    if (R.flagged.unsure.length) L.push(`答對但沒把握：${names(R.flagged.unsure)}`);
    if (R.flagged.due.length) L.push(`該複習：${names(R.flagged.due)}`);
    R.exams.forEach(ex => {
      const c = countBar([].concat(...ex.chs.map(x => x.list))).c;
      L.push(`${ex.title}（${subjName(ex.sid)}）：🟢${c.ok} 🔵${c.due} 🟡${c.shaky} 🔴${c.bad} ⚪${c.none}`);
    });
    const asks = askList(R.flagged);
    if (asks.length) { L.push("可以問問看："); asks.forEach(x => L.push(`・${x.q}`)); }
    return L.join("\n");
  }
  async function copyReport() {
    const t = reportText();
    let ok = false;
    try { await navigator.clipboard.writeText(t); ok = true; } catch (e) {
      const ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
      ta.remove();
    }
    if (ok) { S.report = ""; render(); alert("週報已複製，可以貼到 LINE 或記事本。"); }
    else { S.report = t; render(); const r = $("reportText"); if (r) { r.scrollIntoView({ block: "center" }); r.select(); } }
  }

  // ---------- 登入 ----------
  async function google() {
    const p = new firebase.auth.GoogleAuthProvider();
    p.setCustomParameters({ prompt: "select_account" });
    try { await auth.signInWithPopup(p); }
    catch (e) {
      if (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment") await auth.signInWithRedirect(p);
      else fail(e);
    }
  }
  async function submitMail() {
    const email = $("mEmail").value.trim(), pw = $("mPw").value;
    if (S.mailTab === "login") { try { await auth.signInWithEmailAndPassword(email, pw); } catch (e) { fail(e); } return; }
    if (pw.length < 8) return fail({ code: "auth/weak-password" });
    if (pw !== $("mPw2").value) return say("兩次輸入的密碼不一樣。", true);
    try {
      const cred = await auth.createUserWithEmailAndPassword(email, pw);
      await cred.user.sendEmailVerification();
    } catch (e) { fail(e); }
  }
  async function resetPw() {
    const email = ($("mEmail").value || "").trim();
    if (!email) return say("請先填電子郵件，再按「忘記密碼」。", true);
    try { await auth.sendPasswordResetEmail(email); say(`如果 ${email} 有註冊，會收到一封重設密碼的信。`); } catch (e) { fail(e); }
  }
  async function copyUid() {
    try { await navigator.clipboard.writeText(user.uid); say("已複製帳號 ID。"); }
    catch (e) {
      const el = $("myUid");
      if (el) { const r = document.createRange(); r.selectNodeContents(el); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
      say("沒辦法自動複製，請長按上面的 ID 複製。");
    }
  }

  async function logout() {
    await auth.signOut();
    S.kids = {}; S.kid = ""; S.data = {}; S.find = null; S.report = ""; S.open = ""; S.view = "dash";
    S.admin = false; S.dir = null; S.dirErr = ""; S.dirQ = "";
    try { sessionStorage.removeItem("lvsum.kid"); } catch (e) { /* ignore */ }
  }

  // ---------- 事件 ----------
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-a]");
    if (!t || !auth) return;
    const a = t.dataset.a, k = t.dataset.k;
    if (t.tagName === "A") e.preventDefault();
    if (a === "google") google();
    else if (a === "mail") { S.showMail = !S.showMail; render(); if (S.showMail) $("mEmail").focus(); }
    else if (a.indexOf("tab-") === 0) { S.mailTab = a.slice(4); S.showMail = true; render(); }
    else if (a === "reset") resetPw();
    else if (a === "logout") logout();
    else if (a === "find") findCode();
    else if (a === "bind") bind();
    else if (a === "unfind") { S.find = null; render(); }
    else if (a === "link") { S.view = "link"; S.find = null; render(); if (S.admin && !S.dir) loadDir(); }
    else if (a === "back") { S.view = "dash"; render(); }
    else if (a === "kid") { S.kid = k; S.view = "dash"; S.open = ""; S.report = ""; try { sessionStorage.setItem("lvsum.kid", k); } catch (x) { /* ignore */ } render(); loadKid(k); }
    else if (a === "reload") { S.report = ""; loadKid(S.kid, true); }
    else if (a === "report") copyReport();
    else if (a === "open") { S.open = S.open === t.dataset.s ? "" : t.dataset.s; render(); }
    else if (a === "unbind") unbind(k);
    else if (a === "rename") rename(k);
    else if (a === "pick") pick(k);
    else if (a === "dirload") { S.dir = null; render(); loadDir(); }
    else if (a === "copyuid") copyUid();
  });
  document.addEventListener("input", e => {
    if (e.target.id !== "dirQ") return;
    S.dirQ = e.target.value;
    const l = $("dirList"); if (l) l.innerHTML = dirRows();
  });
  document.addEventListener("submit", e => { if (e.target.id === "mailForm") { e.preventDefault(); submitMail(); } });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "code") { e.preventDefault(); findCode(); } });
  document.addEventListener("change", e => {
    if (e.target.id !== "keep" || !auth) return;
    try { localStorage.setItem(KEEP, e.target.checked ? "1" : "0"); } catch (x) { /* ignore */ }
    auth.setPersistence(e.target.checked ? firebase.auth.Auth.Persistence.LOCAL : firebase.auth.Auth.Persistence.SESSION).catch(() => {});
  });

  async function init() {
    if (!(CFG && CFG.apiKey)) { ready = true; return render(); }
    try {
      await loadScript(SDK + "firebase-app-compat.js");
      await loadScript(SDK + "firebase-auth-compat.js");
      await loadScript(SDK + "firebase-firestore-compat.js");
      // 獨立的 app 名稱：登入狀態和各科學習站分開
      const app = firebase.apps.find(x => x.name === "lvsum") || firebase.initializeApp(CFG, "lvsum");
      auth = app.auth(); db = app.firestore();
      auth.languageCode = "zh-TW";
      await auth.setPersistence(keep() ? firebase.auth.Auth.Persistence.LOCAL : firebase.auth.Auth.Persistence.SESSION).catch(() => {});
      auth.getRedirectResult().catch(fail);
      auth.onAuthStateChanged(u => {
        const changed = (u && u.uid) !== (user && user.uid);
        user = u; ready = true;
        if (!u) { S.kids = {}; S.kid = ""; S.data = {}; S.admin = false; S.dir = null; S.dirErr = ""; S.dirQ = ""; render(); return; }
        if (changed) { render(); loadKids(); }
      });
    } catch (e) {
      ready = true;
      $("main").innerHTML = `<div class="card"><p class="msg bad">連不上網路，請確認網路後重新整理。</p></div>`;
    }
  }
  render();
  init();
})();
