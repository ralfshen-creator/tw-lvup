/*
 * 科目設定：國中社會（翰林版，歷史、地理、公民三科合在同一個站）。學習引擎 js/app.js、js/storage.js 和其他站相同，只換這個檔案和 data/ 裡的課程、題庫。
 * 章節代碼：7A-G1 是七上地理第 1 章、7A-H1 是歷史、7A-C1 是公民。
 */
window.SITE = {
  name: "國中社會學習站",
  nameEn: "Social Studies",
  publisher: "翰林",
  // 每一站的前綴都不同，放在同一個網址下時學習紀錄才不會混在一起
  storagePrefix: "so.",
  backupName: "國中社會學習站備份",
  backupApp: "JHS_Social_Learning",
  grades: [7, 8, 9],
  defaultGrade: 7,
  terms: {
    "7A": { grade: 7, half: "上" }, "7B": { grade: 7, half: "下" },
    "8A": { grade: 8, half: "上" }, "8B": { grade: 8, half: "下" },
    "9A": { grade: 9, half: "上" }, "9B": { grade: 9, half: "下" }
  },
  gradeName: { 7: "七年級", 8: "八年級", 9: "九年級" },
  // 用自然站已有的標籤顏色：earth 棕色＝地理、chem 橘色＝歷史、phys 藍色＝公民
  subjectTags: { earth: "地理", chem: "歷史", phys: "公民" },
  lessonsIntro: `依 108 課綱、<b>翰林版</b>國中社會編排，每一冊分地理、歷史、公民三部分；七上到八下每冊各 18 章，九上 18 章、九下 7 章。點進去看重點整理、年代表、地圖示意和圖解。`,
  versionNote: `章名依據：彰化縣多所國中公告的 115 學年度七～九年級社會領域課程計畫（版本欄標示翰林），彼此交叉比對。翰林版八上、九上有兩種章名不同的版本，本站依家長確認採用八上地理第一章為「中國的地形」的版本。重點內容依各校計畫列出的學習目標與 108 課綱社會領域學習內容整理，是本站自編，不是課本原文。地圖都是示意圖，不是精確比例。`,
  capRange: /^(7|8|9)/,
  capRangeName: "七、八、九年級",
  capQuestions: 30,
  capMinutes: 40,
  capNote: "會考社會實際是 70 分鐘、54 題左右，題目常結合圖表和文字資料；這裡只用本站題庫做綜合練習。",
  formulasName: "重點",
  formulasTip: "把重要的年代、人物、地名和名詞記熟，也要知道「為什麼」和前因後果",
  sims: []
};

// 「題庫 / 匯入」頁下載的範本
window.SITE.csvTemplate = [
  "章節,題型,題目,選項A,選項B,選項C,選項D,答案,解析,來源,年份,難度,圖片",
  '7A-H2,單選,荷蘭人在臺灣南部建立的城堡是哪一座？,熱蘭遮城,聖薩爾瓦多城,億載金城,紅毛城,A,熱蘭遮城位於今天的臺南安平,七上第一次段考,115,1,',
  '7A-G3,是非,臺灣的河川大多短促、坡度陡。,,,,,O,山地多、距離海近，所以河川短而急,七上第一次段考,115,1,',
  ',單選,（會考題，章節空白會歸到預設章節）下列何者是基本人權？,平等權,選舉權,納稅,服兵役,A,,115 會考,115,2,'
].join("\r\n");

window.SITE.jsonTemplate = JSON.stringify([
  { chapter: "7A-H2", type: "single", q: "荷蘭人在臺灣南部建立的城堡是哪一座？", options: ["熱蘭遮城", "聖薩爾瓦多城", "億載金城", "紅毛城"], answer: "A", explain: "熱蘭遮城位於今天的臺南安平。", source: "七上第一次段考", year: "115", difficulty: 1 },
  { chapter: "7A-G3", type: "tf", q: "臺灣的河川大多短促、坡度陡。", answer: "O", source: "七上第一次段考", year: "115" }
], null, 2);
