/*
 * 國中社會八、九年級的圖解（SVG）。沿用 figures.js 的小工具（FIG._）。
 * 都是示意圖；q 開頭的是看圖題用的圖，圖上不寫答案。
 */
(function () {
  const { T, L, R, C, poly, pline, defs, A, timeline, boxes } = window.FIG._;

  // ================= 八上 地理 =================
  // 中國地勢三級階梯（西高東低的剖面示意）
  const steps = (q) => {
    const pts = [[40, 290], [40, 60], [210, 60], [230, 140], [420, 140], [440, 205], [600, 205], [600, 290]];
    let g = poly(pts, "s-earth-soft") + L(30, 290, 610, 290, "s-line");
    if (q) {
      g += T(125, 50, "甲", "s-accent-text") + T(330, 130, "乙", "s-accent-text") + T(520, 195, "丙", "s-accent-text");
    } else {
      g += T(125, 86, "第一階梯", "s-small") + T(125, 104, "平均 4000 公尺以上", "s-tiny") + T(125, 128, "青藏高原", "s-tiny") +
        T(330, 166, "第二階梯", "s-small") + T(330, 184, "約 1000～2000 公尺", "s-tiny") + T(330, 208, "內蒙古高原、黃土高原", "s-tiny") + T(330, 224, "四川盆地、雲貴高原", "s-tiny") +
        T(520, 230, "第三階梯", "s-small") + T(520, 248, "多在 500 公尺以下", "s-tiny") + T(520, 272, "東北、華北、長江中下游平原", "s-tiny");
    }
    g += T(40, 310, "西", "s-small", "start") + T(600, 310, "東", "s-small", "end");
    return `<svg viewBox="0 0 640 320" width="640" role="img" aria-label="${q ? "中國地勢的三級階梯，標有甲乙丙" : "中國地勢西高東低的三級階梯"}">${g}</svg>`;
  };
  const chinaSteps = steps(false), qSteps = steps(true);

  // 秦嶺—淮河線南北的差異
  const qinling = boxes([
    { name: "北方（秦嶺—淮河以北）", note: "冬季較冷、雨量較少；溫帶季風氣候；旱作：小麥、雜糧", cls: "s-node" },
    { name: "南方（秦嶺—淮河以南）", note: "冬季較暖、雨量較多；副熱帶季風氣候；水田：稻米", cls: "s-node-chem" }
  ], { bw: 250, h: 150, label: "秦嶺—淮河線南北的差異" });

  // ================= 八上 歷史 =================
  const history8A = timeline([
    { year: "約前 1600", name: "商", note: "甲骨文；青銅器" },
    { year: "約前 1046", name: "周", note: "封建；宗法" },
    { year: "前 221", name: "秦", note: "統一；郡縣制" },
    { year: "前 202", name: "漢", note: "獨尊儒術；絲路" },
    { year: "581／618", name: "隋、唐", note: "科舉；開放胸襟" },
    { year: "960", name: "宋", note: "重文輕武；商業興盛" },
    { year: "1271", name: "元", note: "蒙古建立；四等人" },
    { year: "1368", name: "明", note: "海禁；鄭和下西洋" },
    { year: "1644", name: "清", note: "滿洲入關；鴉片戰爭" }
  ], { w: 900, h: 150, label: "中國從商周到清的朝代順序" });

  // ================= 八上 公民 =================
  // 中央政府體制（五院）
  const govFig = (() => {
    const names = [["行政院", "最高行政機關"], ["立法院", "最高立法機關"], ["司法院", "最高司法機關"], ["考試院", "最高考試機關"], ["監察院", "最高監察機關"]];
    let g = R(260, 15, 160, 46, "s-node-chem", 8) + T(340, 44, "總統（國家元首）", "s-text") + T(340, 90, "五院分別行使職權、互相制衡（不是總統的下屬機關）", "s-tiny");
    names.forEach(([n, d], i) => {
      const x = 12 + i * 132;
      g += R(x, 105, 128, 64, "s-node", 8) + T(x + 64, 132, n, "s-text") + T(x + 64, 154, d, "s-tiny");
    });
    return `<svg viewBox="0 0 680 185" width="680" role="img" aria-label="我國中央政府的組織：總統與五院">${g}</svg>`;
  })();

  // ================= 八下 歷史 =================
  const history8B = timeline([
    { year: "1911", name: "武昌起事", note: "辛亥革命" },
    { year: "1912", name: "中華民國", note: "清帝退位" },
    { year: "1919", name: "五四運動", note: "反對巴黎和會；新文化" },
    { year: "1928", name: "北伐完成", note: "形式上統一" },
    { year: "1937", name: "中日戰爭", note: "盧溝橋事變" },
    { year: "1949", name: "中共建政", note: "國民政府遷臺" },
    { year: "1966", name: "文化大革命", note: "社會動盪十年" },
    { year: "1978", name: "改革開放", note: "經濟特區", cls: "s-chem-fill" }
  ], { w: 860, h: 150, label: "中華民國建立到中共改革開放的重要年代" });

  // ================= 八下 公民 =================
  // 三種訴訟的比較
  const lawsuits = boxes([
    { name: "民事訴訟", note: "私人之間的權利糾紛；例：欠錢不還、車禍賠償；原告對被告" },
    { name: "刑事訴訟", note: "追究犯罪、處以刑罰；檢察官偵查、起訴；或被害人自訴" },
    { name: "行政救濟", note: "不服政府機關的處分；先訴願；再提行政訴訟" }
  ], { bw: 200, h: 150, label: "民事訴訟、刑事訴訟與行政救濟" });

  // ================= 九上 地理 =================
  // 地中海型氣候（看圖題，不寫地名）：夏乾冬雨
  const qMed = (() => {
    const temp = [10, 11, 13, 16, 20, 24, 27, 27, 24, 19, 14, 11];
    const rain = [110, 90, 70, 50, 25, 8, 3, 5, 25, 70, 100, 120];
    let g = L(50, 220, 530, 220, "s-line") + L(50, 20, 50, 220, "s-line");
    rain.forEach((r, i) => { const h = r * 1.2; g += R(58 + i * 40, 220 - h, 24, h, "s-node") + T(70 + i * 40, 236, i + 1, "s-tiny"); });
    g += pline(temp.map((t, i) => [70 + i * 40, 200 - t * 5]), "s-chem-line");
    return `<svg viewBox="0 0 560 260" width="560" role="img" aria-label="某地各月的氣溫折線和雨量長條">${g}
  ${T(290, 254, "月份（長條：雨量；折線：氣溫）", "s-tiny")}${T(530, 12, "氣候示意圖：只比較季節變化，不讀精確數值", "s-tiny", "end")}
</svg>`;
  })();

  // 全球暖化的成因與影響
  const warming = boxes([
    { name: "原因", note: "燃燒化石燃料；砍伐森林；溫室氣體增加" },
    { name: "現象", note: "全球均溫上升；冰川、海冰減少" },
    { name: "影響", note: "海平面上升；極端天氣增加；生態改變" },
    { name: "因應", note: "節能減碳；再生能源；國際協議" }
  ], { bw: 150, h: 150, label: "全球暖化的原因、現象、影響與因應" });

  // ================= 九上 歷史 =================
  const history9A = timeline([
    { year: "約前 3500", name: "兩河流域", note: "楔形文字" },
    { year: "約前 3000", name: "古埃及", note: "金字塔" },
    { year: "前 5 世紀", name: "雅典民主", note: "公民直接參與" },
    { year: "前 27", name: "羅馬帝國", note: "羅馬法" },
    { year: "7 世紀", name: "伊斯蘭教", note: "穆罕默德" },
    { year: "14 世紀起", name: "文藝復興", note: "人文主義" },
    { year: "1517", name: "宗教改革", note: "馬丁路德" },
    { year: "1776", name: "美國獨立", note: "獨立宣言" },
    { year: "1789", name: "法國大革命", note: "人權宣言", cls: "s-chem-fill" }
  ], { w: 900, h: 150, label: "古文明到近代歐洲的重要年代" });

  // ================= 九上 公民 =================
  // 供需圖（課文用：標出均衡點）與看圖題（需求增加）
  const sd = (q) => {
    const id = q ? "qsd" : "sd";
    let g = defs(id) + A(id, 60, 260, 60, 20, "a") + A(id, 60, 260, 440, 260, "a") + T(52, 24, "價格", "s-small", "end") + T(440, 280, "數量", "s-small", "end");
    g += L(90, 60, 360, 240, "s-accent-line") + T(366, 246, q ? "D₁" : "需求 D", "s-small", "start");
    g += L(90, 240, 360, 60, "s-chem-line") + T(366, 58, "供給 S", "s-small", "start");
    if (q) {
      g += L(150, 60, 420, 240, "s-accent-line", 'stroke-dasharray="6 4"') + T(424, 246, "D₂", "s-small", "start");
    } else {
      g += C(225, 150, 5, "s-earth-fill") + L(60, 150, 225, 150, "s-guide") + L(225, 150, 225, 260, "s-guide") +
        T(56, 154, "P*", "s-small", "end") + T(225, 276, "Q*", "s-small") + T(215, 140, "均衡點", "s-tiny", "end");
    }
    return `<svg viewBox="0 0 470 290" width="470" role="img" aria-label="${q ? "需求線從 D1 移到 D2，供給線不變" : "供給線與需求線相交於均衡點"}">${g}</svg>`;
  };
  const sdFig = sd(false), qSD = sd(true);

  // 生產要素
  const factors = boxes([
    { name: "土地", note: "自然資源；報酬：地租" },
    { name: "勞動", note: "人的勞力、腦力；報酬：工資" },
    { name: "資本", note: "機器、廠房；報酬：利息" },
    { name: "企業才能", note: "組織、承擔風險；報酬：利潤" }
  ], { bw: 150, h: 130, label: "四種生產要素與報酬" });

  // ================= 九下 歷史 =================
  const history9B = timeline([
    { year: "18 世紀後期", name: "工業革命", note: "英國；蒸汽機" },
    { year: "1914", name: "一次大戰", note: "塞拉耶佛事件" },
    { year: "1919", name: "巴黎和會", note: "凡爾賽條約" },
    { year: "1929", name: "經濟大恐慌", note: "極權興起" },
    { year: "1939", name: "二次大戰", note: "德國入侵波蘭" },
    { year: "1945", name: "聯合國", note: "大戰結束" },
    { year: "1947 前後", name: "冷戰", note: "美蘇對峙" },
    { year: "1991", name: "蘇聯解體", note: "冷戰結束", cls: "s-chem-fill" }
  ], { w: 860, h: 150, label: "工業革命到冷戰結束的重要年代" });

  Object.assign(window.FIG, { chinaSteps, qSteps, qinling, history8A, govFig, history8B, lawsuits, qMed, warming, history9A, sdFig, qSD, factors, history9B });
})();
