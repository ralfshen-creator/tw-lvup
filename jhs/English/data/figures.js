/*
 * 國中英語課文圖解（SVG）：時態整理、現在完成式時間線、關係代名詞。
 * curriculum*.js 以 ${FIG.fig(FIG.xxx, "圖說")} 引用。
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

  // 時態總表：3 個時間 × 3 種樣子
  const tenses = (() => {
    const rows = ["現在", "過去", "未來"], cols = ["簡單式", "進行式", "完成式"];
    const cell = [
      ["I play.", "I am playing.", "I have played."],
      ["I played.", "I was playing.", "（高中再學）"],
      ["I will play.", "（高中再學）", "（高中再學）"]
    ];
    let g = "";
    cols.forEach((c, j) => { g += R(90 + j * 170, 10, 164, 36, "s-node-chem", 6) + T(172 + j * 170, 34, c, "s-text"); });
    rows.forEach((r, i) => {
      g += R(10, 52 + i * 52, 74, 46, "s-node-chem", 6) + T(47, 80 + i * 52, r, "s-text");
      cols.forEach((c, j) => { const todo = /高中/.test(cell[i][j]); g += R(90 + j * 170, 52 + i * 52, 164, 46, "s-node", 6) + T(172 + j * 170, 80 + i * 52, cell[i][j], todo ? "s-tiny" : "s-small"); });
    });
    return `<svg viewBox="0 0 610 215" width="610" role="img" aria-label="國中要學的時態整理">${g}</svg>`;
  })();

  // 現在完成式：從過去延續到現在
  const perfect = (() => {
    let g = L(30, 90, 580, 90, "s-line") + C(120, 90, 6, "s-accent-fill") + C(470, 90, 6, "s-chem-fill");
    g += `<line x1="126" y1="90" x2="462" y2="90" class="s-chem-line" stroke-width="5"/>`;
    g += T(120, 70, "2020 年 9 月（搬進來）", "s-small") + T(470, 70, "2026 年 9 月（說話時）", "s-small") + T(295, 120, "I have lived here since 2020. / for six years.", "s-small");
    g += T(120, 145, "since + 起點", "s-tiny") + T(295, 145, "for + 一段時間", "s-tiny") + T(470, 145, "到現在還住在這裡", "s-tiny");
    return `<svg viewBox="0 0 610 160" width="610" role="img" aria-label="現在完成式表示從過去持續到現在">${g}</svg>`;
  })();

  // 關係代名詞：把兩句合成一句
  const relative = (() => {
    let g = R(10, 10, 590, 40, "s-node", 6) + T(305, 36, "The man is my favorite star. + He shook hands with me.", "s-small");
    g += T(305, 74, "↓  He 換成 who，整句放到 the man 後面", "s-tiny");
    g += R(10, 86, 590, 40, "s-node-chem", 6) + T(305, 112, "The man who shook hands with me is my favorite star.", "s-small");
    g += T(305, 150, "先行詞是人：who／that；是物：which／that", "s-tiny");
    return `<svg viewBox="0 0 610 162" width="610" role="img" aria-label="用關係代名詞 who 合併兩個句子">${g}</svg>`;
  })();

  window.FIG = { fig, tenses, perfect, relative };
})();
