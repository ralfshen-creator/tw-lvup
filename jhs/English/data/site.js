/*
 * 科目設定：國中英語（翰林版）。學習引擎 js/app.js、js/storage.js 和其他站相同，只換這個檔案和 data/ 裡的課程、題庫。
 * 單元代碼：7A-0 是七上 Starter，7A-1 是七上 Unit 1。js/speak.js 和國小英語站相同：點英文會念出來。
 */
window.SITE = {
  name: "國中英語學習站",
  nameEn: "English",
  publisher: "翰林",
  // 每一站的前綴都不同，放在同一個網址下時學習紀錄才不會混在一起
  storagePrefix: "en.",
  backupName: "國中英語學習站備份",
  backupApp: "JHS_English_Learning",
  grades: [7, 8, 9],
  defaultGrade: 7,
  terms: {
    "7A": { grade: 7, half: "上" }, "7B": { grade: 7, half: "下" },
    "8A": { grade: 8, half: "上" }, "8B": { grade: 8, half: "下" },
    "9A": { grade: 9, half: "上" }, "9B": { grade: 9, half: "下" }
  },
  gradeName: { 7: "七年級", 8: "八年級", 9: "九年級" },
  // 借用自然站的標籤顏色：earth＝入門、phys＝句型、chem＝時態
  subjectTags: { earth: "入門", phys: "句型", chem: "時態" },
  lessonsIntro: `依 108 課綱、<b>翰林版</b>國中英語編排：七上 Starter＋6 課、七下到九上每冊 6 課、九下 4 課。每一課有重點單字、文法、對話或短文三部分，點英文可以聽發音。`,
  versionNote: `單元名稱依據：網路上整理的翰林版國中英語各冊單元表（七上 113 年修訂版、八上 114 年修訂版、九上 115 年修訂版，其餘各冊一個版本），並參考 115 學年度學校段考範圍（七上第一次段考考 Starter、Unit 1、Unit 2）。
<b>每一課的文法重點是本站依單元名稱和一般國中英語文法順序整理的，請對照孩子的課本確認</b>；如果學校用的是別的修訂版，單元名稱可能略有不同。
單字表、文法說明、對話、短文和題目都是本站自己寫的，不是課本內容；人物名字（Amy、Ken、Mia、Leo）也是本站取的。各冊的 Culture &amp; Festival 文化單元沒有做。`,
  capRange: /^(7|8|9)/,
  capRangeName: "七、八、九年級",
  capQuestions: 30,
  capMinutes: 40,
  capNote: "會考英語分閱讀（60 分鐘、43 題左右）和聽力（25 分鐘左右）；這裡只用本站題庫做閱讀、文法的綜合練習，沒有聽力測驗。",
  // 填充題比英文拼字：不刪掉字裡面的空白（f o r t y 不算 forty）；見 app.js 的 "english-text"
  fillFormat: "english-text",
  formulasName: "句型",
  formulasTip: "把每一課的句型念熟、會自己造句；點英文可以聽發音",
  sims: []
};

// 「題庫 / 匯入」頁下載的範本
window.SITE.csvTemplate = [
  "章節,題型,題目,選項A,選項B,選項C,選項D,答案,解析,來源,年份,難度,圖片",
  '7B-1,單選,She ___ basketball every day.,play,plays,playing,is play,B,主詞 she 是第三人稱單數，現在式動詞加 s,七下第一次段考,116,1,',
  '7B-6,填充,go 的過去式是什麼？,,,,,went,go 是不規則動詞,七下第三次段考,116,1,',
  ',單選,（會考題，章節空白會歸到預設章節）I have ___ finished my homework.,yet,already,ago,since,B,現在完成式肯定句用 already,116 會考,116,2,'
].join("\r\n");

window.SITE.jsonTemplate = JSON.stringify([
  { chapter: "7B-1", type: "single", q: "She ___ basketball every day.", options: ["play", "plays", "playing", "is play"], answer: "B", explain: "主詞 she 是第三人稱單數，現在式動詞加 s。", source: "七下第一次段考", year: "116", difficulty: 1 },
  { chapter: "7B-6", type: "fill", q: "go 的過去式是什麼？", answer: "went", source: "七下第三次段考" }
], null, 2);
