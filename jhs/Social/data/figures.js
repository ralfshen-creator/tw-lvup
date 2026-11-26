/*
 * 國中社會課文圖解（SVG）。地圖都是示意圖：臺灣輪廓用經緯度大略描點，不是精確比例。
 * curriculum*.js 以 ${FIG.fig(FIG.xxx, "圖說")} 引用。課文圖會標出答案；q 開頭的是看圖題用的圖，圖上不寫答案。
 * 小工具（timeline、mapper、island……）和國小社會站相同。
 */
(function () {
  function fig(svg, caption) {
    return `<figure class="fig"><div class="fig-scroll">${svg}</div><div class="fig-hint">← 左右滑動看完整圖，或點圖放大 →</div>${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
  }
  const r1 = n => Math.round(n * 10) / 10;
  const T = (x, y, s, cls, anchor) => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor || "middle"}" class="${cls || "s-text"}">${s}</text>`;
  const L = (x1, y1, x2, y2, cls, extra) => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" class="${cls || "s-line"}" ${extra || ""}/>`;
  const R = (x, y, w, h, cls, rx) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" ${rx ? `rx="${rx}"` : ""} class="${cls}"/>`;
  const C = (x, y, r, cls) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" class="${cls}"/>`;
  const P = (d, cls) => `<path d="${d}" class="${cls}"/>`;
  const poly = (pts, cls) => `<polygon points="${pts.map(p => r1(p[0]) + "," + r1(p[1])).join(" ")}" class="${cls}"/>`;
  const pline = (pts, cls) => `<polyline points="${pts.map(p => r1(p[0]) + "," + r1(p[1])).join(" ")}" class="${cls}" fill="none"/>`;
  const mk = (id, cls) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" class="${cls}"/></marker>`;
  const defs = id => `<defs>${mk(id + "a", "s-accent-fill")}${mk(id + "r", "s-chem-fill")}${mk(id + "e", "s-earth-fill")}</defs>`;
  const A = (id, x1, y1, x2, y2, kind) => { const k = kind || "a"; const cls = { a: "s-arrow", r: "s-chem-arrow", e: "s-earth-arrow" }[k]; return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" class="${cls}" marker-end="url(#${id}${k})"/>`; };

  // 臺灣本島輪廓（經度、緯度大略描點），mapper() 把經緯度換成畫面座標
  const TW = [[121.53, 25.3], [121.75, 25.15], [122.0, 25.0], [121.85, 24.6], [121.65, 24.1], [121.55, 23.6], [121.35, 23.1], [121.15, 22.75], [120.92, 22.35], [120.85, 21.9],
    [120.72, 21.95], [120.62, 22.35], [120.3, 22.6], [120.15, 23.0], [120.1, 23.45], [120.25, 23.85], [120.5, 24.35], [120.85, 24.8], [121.1, 25.05], [121.38, 25.2]];
  const mapper = (o) => p => [o.x + (p[0] - o.lon0) * o.k, o.y + (o.lat0 - p[1]) * o.k];
  const island = (m, cls) => poly(TW.map(m), cls || "s-earth-soft");

  // 年代表：items = [{ year, name, note（用「；」分行）, cls }]
  function timeline(items, o) {
    const x0 = 20, w = o.w - 40, n = items.length;
    let g = L(x0, 60, x0 + w, 60, "s-line");
    items.forEach((it, i) => {
      const x = x0 + w * (i + 0.5) / n;
      g += C(x, 60, 6, it.cls || "s-accent-fill") + T(x, 40, it.year, "s-small") + T(x, 86, it.name, "s-text") + (it.note || "").split("；").map((ln, k) => T(x, 106 + k * 16, ln, "s-tiny")).join("");
    });
    return `<svg viewBox="0 0 ${o.w} ${o.h || 120}" width="${o.w}" role="img" aria-label="${o.label}">${g}</svg>`;
  }
  // 方塊排版：items = [{ name, note（用「；」分行）, cls }]
  function boxes(items, o) {
    const n = items.length, bw = o.bw || 120, gap = 10, w = n * bw + (n + 1) * gap, h = o.h || 130;
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${o.label}">
  ${items.map((it, i) => R(gap + i * (bw + gap), 20, bw, h - 40, it.cls || "s-node", 8) + T(gap + i * (bw + gap) + bw / 2, 50, it.name, "s-text") +
    (it.note || "").split("；").map((ln, k) => T(gap + i * (bw + gap) + bw / 2, 74 + k * 18, ln, "s-tiny")).join("")).join("")}
</svg>`;
  }

  // ================= 七上 地理 =================
  // 經緯度與臺灣的位置
  const latlon = (() => {
    const m = mapper({ x: 80, y: 30, lon0: 119.5, lat0: 25.6, k: 90 });
    let g = "";
    for (let lon = 120; lon <= 122; lon++) { const a = m([lon, 25.6]), b = m([lon, 21.7]); g += L(a[0], a[1], b[0], b[1], "s-guide") + T(a[0], a[1] - 8, `${lon}°E`, "s-tiny"); }
    for (let lat = 22; lat <= 25; lat++) { const a = m([119.5, lat]), b = m([122.4, lat]); g += L(a[0], a[1], b[0], b[1], "s-guide") + T(a[0] - 6, a[1] + 4, `${lat}°N`, "s-tiny", "end"); }
    const t = m([0, 23.5])[1];
    return `<svg viewBox="0 0 410 400" width="410" role="img" aria-label="臺灣的經緯度範圍與北回歸線">${g}${island(m)}
  ${L(80, t, 345, t, "s-warn-line")}${T(348, t + 4, "北回歸線", "s-tiny", "start")}
  ${T(200, 392, "臺灣本島約在東經 120°～122°、北緯 22°～25° 之間（示意）", "s-tiny")}
</svg>`;
  })();

  // 臺灣的地形（山脈、平原、盆地）：標籤放在兩側，用引線連到位置
  const terrain = (q) => {
    const m = mapper({ x: 140, y: 20, lon0: 119.95, lat0: 25.4, k: 150 });
    const ranges = [
      ["雪山山脈", [[121.9, 24.98], [121.55, 24.7], [121.2, 24.38], [121.0, 24.12]], 0.35, "R", 70],
      ["中央山脈", [[121.72, 24.5], [121.35, 24.02], [121.1, 23.4], [120.93, 22.7], [120.84, 22.05]], 0.4, "R", 190],
      ["海岸山脈", [[121.55, 23.95], [121.42, 23.45], [121.2, 22.85]], 0.5, "R", 345],
      ["玉山山脈", [[120.98, 23.7], [120.9, 23.25], [120.8, 22.9]], 0.5, "L", 290],
      ["阿里山山脈", [[120.78, 23.8], [120.65, 23.35], [120.55, 23.0]], 0.4, "L", 230]
    ];
    const letters = ["甲", "乙", "丙", "丁", "戊"];
    const lead = (pt, side, ly, label, cls) => { const lx = side === "L" ? 110 : 470; return L(pt[0], pt[1], lx, ly, "s-guide") + T(side === "L" ? lx - 4 : lx + 4, ly + 4, label, cls, side === "L" ? "end" : "start"); };
    let g = island(m);
    ranges.forEach(([n, pts, t, side, ly], i) => {
      const P = pts.map(m); g += pline(P, "s-earth-line");
      const k = Math.floor(t * (P.length - 1)), a = P[k], b = P[k + 1] || a, mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      g += lead(mid, side, ly, q ? letters[i] : n, q ? "s-accent-text" : "s-small");
    });
    if (!q) {
      const spot = (lon, lat, n, side, ly) => { const p = m([lon, lat]); return C(p[0], p[1], 4, "s-earth-fill") + lead(p, side, ly, n, "s-tiny"); };
      g += spot(121.5, 25.05, "臺北盆地", "L", 40) + spot(120.68, 24.15, "臺中盆地", "L", 150) + spot(120.25, 23.2, "嘉南平原", "L", 350) + spot(120.5, 22.65, "屏東平原", "L", 430) +
        spot(121.75, 24.7, "蘭陽平原", "R", 130) + spot(121.3, 23.5, "花東縱谷", "R", 295);
      const y = m([120.96, 23.47]); g += C(y[0], y[1], 5, "s-chem-fill") + lead(y, "R", 245, "玉山 3952 公尺", "s-tiny");
    }
    return `<svg viewBox="0 0 580 580" width="580" role="img" aria-label="${q ? "臺灣的五大山脈，標有甲到戊" : "臺灣的五大山脈與主要平原、盆地"}">${g}${T(290, 572, "示意圖，位置大約", "s-tiny")}</svg>`;
  };
  const terrainFig = terrain(false), qTerrain = terrain(true);

  // 季風與迎風面
  const monsoon = (() => {
    const m = mapper({ x: 140, y: 20, lon0: 119.8, lat0: 25.5, k: 70 });
    return `<svg viewBox="0 0 560 300" width="560" role="img" aria-label="冬季東北季風與夏季西南季風">${defs("ms")}
  ${island(m)}
  ${A("ms", 470, 40, 330, 100, "a")}${T(550, 24, "冬季：東北季風", "s-small", "end")}${T(550, 130, "北部、東北部多雨（迎風面）", "s-tiny", "end")}
  ${A("ms", 60, 270, 170, 200, "r")}${T(20, 292, "夏季：西南季風", "s-small", "start")}${T(20, 232, "南部多雨（迎風面）", "s-tiny", "start")}
  ${T(500, 230, "颱風：夏、秋兩季", "s-tiny", "end")}${T(500, 248, "從東南方海面接近", "s-tiny", "end")}
</svg>`;
  })();

  // 主要河川長度
  const rivers = (() => {
    const data = [["濁水溪", 186.6, "最長"], ["高屏溪", 171, "流域面積最大"], ["淡水河", 158.7, "流經臺北盆地"]];
    let g = "";
    data.forEach(([n, km, note], i) => { const y = 30 + i * 50; g += T(70, y + 20, n, "s-text", "end") + R(80, y, km * 2, 28, i === 0 ? "s-node-chem" : "s-node", 4) + T(86 + km * 2, y + 20, `${km} 公里　${note}`, "s-small", "start"); });
    return `<svg viewBox="0 0 600 190" width="600" role="img" aria-label="臺灣三條主要河川的長度">${g}${T(300, 182, "臺灣河川多短促、坡度陡，豐水期和枯水期水量差別大", "s-tiny")}</svg>`;
  })();

  // ================= 七下 地理 =================
  // 人口金字塔的三種類型
  const pyramid = (q) => {
    const shape = (x, rows, label, note) => {
      let g = "";
      rows.forEach((w, i) => { const y = 30 + i * 18; g += R(x - w, y, w, 14, "s-node") + R(x, y, w, 14, "s-node-chem"); });
      return g + L(x, 26, x, 30 + rows.length * 18, "s-line") + (q ? T(x, 30 + rows.length * 18 + 22, label, "s-accent-text") : T(x, 30 + rows.length * 18 + 20, label, "s-small") + T(x, 30 + rows.length * 18 + 38, note, "s-tiny"));
    };
    // 每一列由老到少（上到下）
    const a = [6, 10, 16, 22, 30, 38, 46, 54], b = [18, 24, 28, 30, 30, 30, 30, 30], c = [20, 28, 34, 38, 36, 30, 24, 18];
    return `<svg viewBox="0 0 600 240" width="600" role="img" aria-label="${q ? "三種人口金字塔，標有甲乙丙" : "人口金字塔的三種類型"}">
  ${shape(100, a, q ? "甲" : "金字塔型", "出生多、死亡多；人口增加")}${shape(300, b, q ? "乙" : "鐘型", "出生、死亡都少；人口穩定")}${shape(500, c, q ? "丙" : "紡錘型（壺型）", "出生少、老人多；人口可能減少")}
  ${q ? "" : T(300, 16, "左邊男性、右邊女性；越上面年齡越大", "s-tiny")}
</svg>`;
  };
  const pyramidFig = pyramid(false), qPyramid = pyramid(true);

  // 產業的三個級別
  const industry = boxes([
    { name: "第一級產業", note: "直接取自自然；農、林、漁、牧", cls: "s-node" },
    { name: "第二級產業", note: "把原料加工；製造業、營建業", cls: "s-node-chem" },
    { name: "第三級產業", note: "提供服務；商業、運輸、金融、觀光", cls: "s-node" }
  ], { bw: 170, h: 130, label: "三級產業的分類" });

  // ================= 七上 歷史 =================
  const history7A = timeline([
    { year: "史前", name: "史前文化", note: "舊石器；新石器；金屬器" },
    { year: "1624", name: "荷蘭", note: "南部大員；（1626 西班牙北部）" },
    { year: "1662", name: "鄭氏", note: "鄭成功趕走；荷蘭人" },
    { year: "1683", name: "清帝國", note: "施琅攻臺；鄭氏降清" },
    { year: "1860 年代", name: "開港通商", note: "淡水、雞籠；安平、打狗" },
    { year: "1885", name: "臺灣建省", note: "劉銘傳；首任巡撫", cls: "s-chem-fill" }
  ], { w: 720, h: 150, label: "臺灣從史前到清帝國時期的重要年代" });

  // 清帝國時期開港通商的港口
  const ports = (() => {
    const m = mapper({ x: 120, y: 20, lon0: 119.7, lat0: 25.5, k: 70 });
    const pin = (lon, lat, name, anchor, dx) => { const p = m([lon, lat]); return C(p[0], p[1], 5, "s-chem-fill") + T(p[0] + (dx || 0), p[1] + 5, name, "s-small", anchor); };
    return `<svg viewBox="0 0 470 300" width="470" role="img" aria-label="清帝國時期開放的四個通商港口">
  ${island(m)}${pin(121.44, 25.17, "淡水", "end", -10)}${pin(121.74, 25.13, "雞籠（基隆）", "start", 10)}${pin(120.16, 23.0, "安平", "end", -10)}${pin(120.27, 22.62, "打狗（高雄）", "end", -10)}
  ${T(330, 130, "英法聯軍之役後的條約", "s-small", "start")}${T(330, 150, "（1858 天津條約、", "s-tiny", "start")}${T(330, 166, "1860 北京條約）", "s-tiny", "start")}${T(330, 190, "1860 年代陸續開港", "s-tiny", "start")}
  ${T(235, 292, "示意圖，位置大約", "s-tiny")}
</svg>`;
  })();

  // ================= 七下 歷史 =================
  const history7B = timeline([
    { year: "1895", name: "日治開始", note: "馬關條約；割讓臺灣" },
    { year: "1915", name: "西來庵事件", note: "大規模；武裝抗日" },
    { year: "1921", name: "文化協會", note: "非武裝；社會運動" },
    { year: "1937", name: "皇民化運動", note: "中日戰爭；爆發後推行" },
    { year: "1945", name: "戰後", note: "日本投降；中華民國接收" },
    { year: "1947", name: "二二八事件", note: "官民衝突" },
    { year: "1949", name: "戒嚴", note: "政府遷臺；實施戒嚴" },
    { year: "1987", name: "解除戒嚴", note: "政治民主化", cls: "s-chem-fill" }
  ], { w: 860, h: 150, label: "日治時期到戰後臺灣的重要年代" });

  // ================= 七上 公民 =================
  // 基本人權的分類
  const rightsFig = boxes([
    { name: "平等權", note: "不分性別、宗教；種族、階級、黨派" },
    { name: "自由權", note: "人身、言論；宗教、集會結社" },
    { name: "受益權", note: "受教育、請願；訴願、訴訟" },
    { name: "參政權", note: "選舉、罷免；創制、複決" }
  ], { bw: 140, h: 130, label: "憲法保障的基本人權" });

  // ================= 看圖題用 =================
  // 某地的氣候圖（不寫地名）：降雨集中在夏季
  const qClimate = (() => {
    const temp = [19, 20, 22, 25, 27, 28, 29, 28, 28, 26, 23, 20];
    const rain = [20, 25, 40, 75, 180, 400, 390, 420, 260, 50, 15, 15];
    let g = L(50, 220, 530, 220, "s-line") + L(50, 20, 50, 220, "s-line");
    rain.forEach((r, i) => { const h = r / 2.2; g += R(58 + i * 40, 220 - h, 24, h, "s-node") + T(70 + i * 40, 236, i + 1, "s-tiny"); });
    g += pline(temp.map((t, i) => [70 + i * 40, 220 - t * 6]), "s-chem-line");
    return `<svg viewBox="0 0 560 260" width="560" role="img" aria-label="某地各月的氣溫折線和雨量長條">${g}
  ${T(290, 254, "月份（長條：雨量；折線：氣溫）", "s-tiny")}${T(530, 12, "氣候示意圖：只比較季節變化，不讀精確數值", "s-tiny", "end")}
</svg>`;
  })();

  window.FIG = { fig, latlon, terrainFig, qTerrain, monsoon, rivers, pyramidFig, qPyramid, industry, history7A, ports, history7B, rightsFig, qClimate,
    _: { r1, T, L, R, C, P, poly, pline, defs, A, mapper, island, timeline, boxes } };
})();
