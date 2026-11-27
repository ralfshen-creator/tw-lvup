/*
 * 國中國文圖解（SVG）：漢字字體的演變、六書、近體詩格律、句子的種類。
 */
(function () {
  function fig(svg, caption) {
    return `<figure class="fig"><div class="fig-scroll">${svg}</div><div class="fig-hint">← 左右滑動看完整圖，或點圖放大 →</div>${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
  }
  const T = (x, y, s, cls, anchor) => `<text x="${x}" y="${y}" text-anchor="${anchor || "middle"}" class="${cls || "s-text"}">${s}</text>`;
  const R = (x, y, w, h, cls) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${cls}"/>`;
  const L = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="s-line"/>`;
  // 一排方塊（可加箭頭連接）：items = [[標題, 第二行, 第三行]]
  const row = (items, o) => {
    const bw = o.bw || 120, gap = o.gap || 16, h = o.h || 96, w = items.length * bw + (items.length + 1) * gap;
    let g = "";
    items.forEach((it, i) => {
      const x = gap + i * (bw + gap);
      g += R(x, 14, bw, h, it[3] || "s-node") + T(x + bw / 2, 42, it[0], "s-text") + (it[1] ? T(x + bw / 2, 66, it[1], "s-small") : "") + (it[2] ? T(x + bw / 2, 88, it[2], "s-tiny") : "");
      if (o.arrow && i < items.length - 1 && !(items[i + 1][4])) g += T(x + bw + gap / 2, 14 + h / 2 + 5, "→", "s-small");
    });
    return `<svg viewBox="0 0 ${w} ${h + 28}" width="${w}" role="img" aria-label="${o.label}">${g}</svg>`;
  };

  const scripts = row([["甲骨文", "商代", "刻在龜甲獸骨"], ["金文", "商周", "鑄在青銅器"], ["小篆", "秦代", "秦始皇統一文字"], ["隸書", "漢代", "筆畫變方折", "s-node-chem"], ["楷書", "魏晉以後", "今天的標準字"], ["行書、草書", "與楷書並行發展", "漢代已有草書", "s-node", true]], { bw: 112, gap: 18, arrow: true, label: "漢字字體的演變：甲骨文到楷書是主線；行書、草書是並行發展的書體，不是從楷書變來的" });
  const sixWays = row([["象形", "畫出形狀", "日、月、山"], ["指事", "符號表示", "上、下、本"], ["會意", "合字表意", "休、明、林"], ["形聲", "形旁＋聲旁", "江、河、媽", "s-node-chem"], ["轉注", "互相解釋", "考、老"], ["假借", "借音表意", "來、其"]], { bw: 104, gap: 12, label: "六書：造字和用字的方法" });
  const poemForms = row([["五言絕句", "4 句", "每句 5 字"], ["七言絕句", "4 句", "每句 7 字"], ["五言律詩", "8 句", "中間兩聯對仗", "s-node-chem"], ["七言律詩", "8 句", "中間兩聯對仗", "s-node-chem"]], { bw: 130, gap: 16, label: "近體詩的四種主要形式" });
  const sentences = row([["敘事句", "說人或物做什麼", "弟弟踢球。"], ["有無句", "說有或沒有", "桌上有一本書。"], ["表態句", "描寫性質狀態", "天空很藍。"], ["判斷句", "說明是什麼", "鯨魚是哺乳類。", "s-node-chem"]], { bw: 140, gap: 14, label: "四種基本句型" });

  window.FIG = { fig, scripts, sixWays, poemForms, sentences };
})();
