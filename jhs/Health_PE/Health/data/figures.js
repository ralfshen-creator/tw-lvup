/* 國中健康教育：目前沒有額外圖解，只提供 FIG.fig 給課程引用。 */
window.FIG = { fig: (svg, caption) => `<figure class="fig"><div class="fig-scroll">${svg}</div>${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>` };
