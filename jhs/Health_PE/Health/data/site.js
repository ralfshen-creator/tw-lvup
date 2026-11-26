/*
 * 科目設定：國中健康教育（翰林版健康與體育的健康部分）。學習引擎和其他站相同。
 * 章節代碼：7A-1-2 是七上第一篇第 2 章。
 */
window.SITE = {
  name: "國中健康教育學習站",
  nameEn: "Health",
  publisher: "翰林",
  storagePrefix: "he.",
  backupName: "國中健康教育學習站備份",
  backupApp: "JHS_Health_Learning",
  grades: [7, 8, 9],
  defaultGrade: 7,
  terms: {
    "7A": { grade: 7, half: "上" }, "7B": { grade: 7, half: "下" },
    "8A": { grade: 8, half: "上" }, "8B": { grade: 8, half: "下" },
    "9A": { grade: 9, half: "上" }, "9B": { grade: 9, half: "下" }
  },
  gradeName: { 7: "七年級", 8: "八年級", 9: "九年級" },
  // 借用自然站的標籤顏色：earth＝身體保健、chem＝疾病與安全、phys＝心理與社會
  subjectTags: { earth: "身體保健", chem: "疾病與安全", phys: "心理與社會" },
  lessonsIntro: `依 108 課綱、<b>翰林版</b>國中健康與體育的<b>健康部分</b>編排，每學期三篇。內容是重點整理和生活中用得到的健康技能。`,
  versionNote: `篇章名稱依據：彰化縣國中公告的 115 學年度七～九年級健康與體育課程計畫（版本欄標示翰林，以七～九年級都採翰林版的學校為準）。各校會調整篇章的先後順序，請以學校進度為準。
內容與題目都是本站自編，不是課本原文。健康、醫療相關的問題請以醫師、護理師、藥師的意見為準。`,
  capRange: null,
  formulasName: "重點",
  formulasTip: "把重要的數字、口訣和求助專線記熟，更要在生活中做到",
  sims: []
};
window.SITE.csvTemplate = [
  "章節,題型,題目,選項A,選項B,選項C,選項D,答案,解析,來源,年份,難度,圖片",
  '7A-2-1,單選,「3010」的意思是什麼？,用眼30分鐘休息10分鐘,每天看書30頁,視力1.0,30歲前不戴眼鏡,A,近距離用眼30分鐘要休息10分鐘,七上第一次段考,115,1,'
].join("\r\n");
window.SITE.jsonTemplate = JSON.stringify([
  { chapter: "7A-2-1", type: "single", q: "「3010」的意思是什麼？", options: ["用眼30分鐘休息10分鐘", "每天看書30頁", "視力1.0", "30歲前不戴眼鏡"], answer: "A", explain: "近距離用眼30分鐘要休息10分鐘。", source: "七上第一次段考", year: "115", difficulty: 1 }
], null, 2);
