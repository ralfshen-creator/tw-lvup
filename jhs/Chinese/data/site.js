/*
 * 科目設定：國中國文（翰林版）。學習引擎 js/app.js、js/storage.js 和其他站相同，只換這個檔案和 data/ 裡的課程、題庫。
 * 章節代碼：7A-L1 是七上第一課，7A-Y1 是七上語文常識（一）。
 */
window.SITE = {
  name: "國中國文學習站",
  nameEn: "Chinese",
  publisher: "翰林",
  storagePrefix: "zh.",
  backupName: "國中國文學習站備份",
  backupApp: "JHS_Chinese_Learning",
  grades: [7, 8, 9],
  defaultGrade: 7,
  terms: {
    "7A": { grade: 7, half: "上" }, "7B": { grade: 7, half: "下" },
    "8A": { grade: 8, half: "上" }, "8B": { grade: 8, half: "下" },
    "9A": { grade: 9, half: "上" }, "9B": { grade: 9, half: "下" }
  },
  gradeName: { 7: "七年級", 8: "八年級", 9: "九年級" },
  // 借用自然站的標籤顏色：earth＝現代文、chem＝古典文、phys＝語文常識
  subjectTags: { earth: "現代文", chem: "古典文", phys: "語文常識" },
  lessonsIntro: `依 108 課綱、<b>翰林版</b>國中國文編排：七上到八下每冊 10 課＋語文常識 2 篇，九上 9 課＋語文常識 1 篇，九下 6 課。古典詩文有原文、字詞和白話翻譯；現代文章整理文體、主旨和修辭。`,
  versionNote: `課次與課名依據：翰林出版社「115 年翰林國文網頁版 PPT」各冊目錄。
<b>現代文章受著作權保護，本站不轉載課文</b>：只整理作者、文體、主旨與寫作手法；作者或內容沒有把握的課，只寫這一課要練的閱讀能力，並附本站自編的練習短文，請以課本為準。
古典詩文（年代久遠、沒有著作權）收錄原文或重點句子。各冊的「自學選文」沒有做。`,
  capRange: /^(7|8|9)/,
  capRangeName: "七、八、九年級",
  capQuestions: 30,
  capMinutes: 40,
  capNote: "會考國文是 70 分鐘、42 題左右，大多是閱讀理解；這裡只用本站題庫做字詞、修辭、文言和語文常識的綜合練習。",
  formulasName: "重點",
  formulasTip: "把作者、文體、主旨、修辭和文言字詞記熟，也要練習自己讀懂新的文章",
  sims: []
};

window.SITE.csvTemplate = [
  "章節,題型,題目,選項A,選項B,選項C,選項D,答案,解析,來源,年份,難度,圖片",
  '7A-L5,單選,〈背影〉的作者是誰？,朱自清,胡適,琦君,梁實秋,A,背影是朱自清回憶父親的散文,七上第二次段考,115,1,',
  '7A-Y1,填充,表示語氣尚未結束、中間暫停的標點是什麼？,,,,,逗號,逗號表示句子中間的停頓,七上第一次段考,115,1,'
].join("\r\n");

window.SITE.jsonTemplate = JSON.stringify([
  { chapter: "7A-L5", type: "single", q: "〈背影〉的作者是誰？", options: ["朱自清", "胡適", "琦君", "梁實秋"], answer: "A", explain: "背影是朱自清回憶父親的散文。", source: "七上第二次段考", year: "115", difficulty: 1 },
  { chapter: "7A-Y1", type: "fill", q: "表示句子中間停頓的標點是什麼？", answer: "逗號", source: "七上第一次段考" }
], null, 2);
