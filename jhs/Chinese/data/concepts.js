/*
 * 觀念對照：每課兩個觀念，sec 0 是第一小節（課文導讀、原文），sec 1 是第二小節（手法、字詞）。
 * 常見錯誤直接取自該小節的「易錯」提醒；沒有易錯提醒的小節用通用提醒。題目用 concept 欄位指定觀念（例如 7A-L5-a）。
 */
(function () {
  const C = window.CONCEPTS = {};
  const strip = h => h.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  window.CURRICULUM.terms.forEach(t => t.chapters.forEach(c => {
    C[c.id] = c.sections.slice(0, 2).map((s, i) => {
      const warn = (s.html.match(/<div class="box warn">([\s\S]*?)<\/div>/) || [])[1];
      return {
        id: c.id + (i ? "-b" : "-a"),
        name: `${c.title}：${s.title}`,
        sec: i,
        kw: [c.title].concat((c.formulas || []).map(f => f.name)),
        pitfall: warn ? strip(warn).replace(/^易錯：/, "") : (i ? "注意修辭、字詞和寫作手法的判斷方法。" : "先掌握作者、文體、主旨，再看細節。")
      };
    });
  }));
})();
