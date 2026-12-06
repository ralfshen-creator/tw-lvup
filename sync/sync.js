/*
 * 同步檢查（家長綁定用，首頁和各科都沒有連結到這裡）。
 * 用這台裝置「目前登入的帳號」（Firebase 預設 app，整個網域共用），
 * 1. 列出各科最後同步到雲端的時間
 * 2. 按「產生連線碼」：寫入 bindCodes/{碼} = { child: 本人 uid, name, created }，15 分鐘內有效，
 *    在另一台裝置（家長的 summary 頁）輸入這組碼就能綁定。規則見 jhs/firebase/firestore.rules。
 * 這一頁不記任何東西在本機，重新整理後碼就不顯示了。
 */
(function () {
  const CFG = window.FIREBASE_CONFIG;
  const SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
  const NAMES = { ma: "國中數學", pc: "國中理化", so: "國中社會", en: "國中英語", zh: "國中國文", he: "國中健康", it: "國中資訊",
    esma: "國小數學", essc: "國小自然", esso: "國小社會", esen: "國小英語", esch: "國小國語" };
  const ABC = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";   // 去掉容易看錯的 0 O 1 I
  const LIFE = 15 * 60 * 1000;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let auth = null, db = null, user = null, code = "", madeAt = 0, timer = 0;

  function loadScript(src) {
    return new Promise((ok, bad) => {
      const s = document.createElement("script");
      s.src = src; s.onload = ok; s.onerror = () => bad(new Error("load " + src));
      document.head.appendChild(s);
    });
  }
  function ago(d) {
    if (!d) return "—";
    const m = Math.round((Date.now() - d.getTime()) / 60000);
    if (m < 1) return "剛剛";
    if (m < 60) return m + " 分鐘前";
    const h = Math.round(m / 60);
    if (h < 24) return h + " 小時前";
    return Math.round(h / 24) + " 天前";
  }

  async function render() {
    const box = $("box");
    if (!user) {
      box.innerHTML = `<b>這台裝置目前沒有登入帳號</b><p class="muted">沒登入時，學習紀錄只存在這台裝置，不會同步到雲端。</p>`;
      $("codeBox").hidden = true;
      return;
    }
    const name = user.displayName || (user.email || "").split("@")[0] || "已登入";
    box.innerHTML = `<div><b>${esc(name)}</b> <span class="muted">${esc(user.email || "")}</span></div><ul id="siteList"><li><span class="muted">讀取中…</span></li></ul>
      <div class="row" style="margin-top:10px"><span class="muted">要在另一台裝置看這個帳號的紀錄？</span><button class="btn" type="button" id="mk">產生連線碼</button></div>`;
    try {
      const snap = await db.collection("users").doc(user.uid).collection("sites").get();
      const rows = snap.docs.map(d => ({ id: d.id, t: d.data().updated && d.data().updated.toDate ? d.data().updated.toDate() : null }))
        .sort((a, b) => (b.t ? b.t.getTime() : 0) - (a.t ? a.t.getTime() : 0));
      $("siteList").innerHTML = rows.length ? rows.map(r => `<li><span>${esc(NAMES[r.id] || r.id)}</span><span>${ago(r.t)}</span></li>`).join("")
        : `<li><span class="muted">雲端還沒有紀錄（做完一次測驗就會同步）</span></li>`;
    } catch (e) {
      $("siteList").innerHTML = `<li><span class="bad">讀不到雲端紀錄：${esc(e.code || e.message)}</span></li>`;
    }
  }

  function newCode() {
    const a = new Uint8Array(8);
    crypto.getRandomValues(a);
    return Array.from(a, x => ABC[x % 32]).join("");
  }

  async function make() {
    const btn = $("mk"); if (btn) btn.disabled = true;
    await drop();
    const name = user.displayName ? user.displayName + (user.email ? "（" + user.email + "）" : "") : (user.email || "這個帳號");
    for (let i = 0; i < 3; i++) {
      const c = newCode();
      try {
        await db.collection("bindCodes").doc(c).set({ child: user.uid, name: name.slice(0, 120), created: firebase.firestore.FieldValue.serverTimestamp() });
        code = c; madeAt = Date.now();
        showCode();
        if (btn) btn.disabled = false;
        return;
      } catch (e) {
        if (e.code !== "permission-denied" || i === 2) {
          $("codeBox").hidden = false;
          $("codeBox").innerHTML = e.code === "permission-denied"
            ? `<span class="bad">無法產生連線碼：雲端設定還沒更新。</span>`
            : `<span class="bad">無法產生連線碼：${esc(e.code || e.message)}</span>`;
          if (btn) btn.disabled = false;
          return;
        }
        // permission-denied 也可能是碼剛好重複（極少見），換一組再試
      }
    }
  }

  function showCode() {
    const box = $("codeBox");
    box.hidden = false;
    const left = madeAt + LIFE - Date.now();
    if (left <= 0) { box.innerHTML = `<span class="muted">連線碼已過期。</span>`; code = ""; clearInterval(timer); return; }
    const mm = Math.floor(left / 60000), ss = String(Math.floor(left / 1000) % 60).padStart(2, "0");
    box.innerHTML = `<div class="muted">連線碼（還有 ${mm}:${ss} 有效）</div><div class="code">${code.slice(0, 4)} ${code.slice(4)}</div>
      <div class="row"><span class="muted">輸入完成後按「完成」，這組碼就作廢。</span><button class="btn y" type="button" id="done">完成</button></div>`;
    clearInterval(timer);
    timer = setInterval(() => { if (code) showCode(); }, 1000);
  }

  // 作廢目前的碼（只能刪自己產生的）
  async function drop() {
    clearInterval(timer);
    const c = code; code = "";
    $("codeBox").hidden = true; $("codeBox").innerHTML = "";
    if (c) { try { await db.collection("bindCodes").doc(c).delete(); } catch (e) { /* 過期或已刪：不用處理 */ } }
  }

  document.addEventListener("click", e => {
    if (!user) return;
    if (e.target.id === "mk") make();
    else if (e.target.id === "done") drop();
  });
  window.addEventListener("pagehide", () => { if (code && db) db.collection("bindCodes").doc(code).delete().catch(() => {}); });

  async function init() {
    if (!(CFG && CFG.apiKey)) { $("box").innerHTML = `<span class="muted">這個網站沒有開啟雲端同步。</span>`; return; }
    try {
      await loadScript(SDK + "firebase-app-compat.js");
      await loadScript(SDK + "firebase-auth-compat.js");
      await loadScript(SDK + "firebase-firestore-compat.js");
      if (!firebase.apps.length) firebase.initializeApp(CFG);
      auth = firebase.auth(); db = firebase.firestore();
      auth.onAuthStateChanged(u => { user = u; drop(); render(); });
    } catch (e) {
      $("box").innerHTML = `<span class="bad">連不上網路，請確認網路後重新整理。</span>`;
    }
  }
  init();
})();
