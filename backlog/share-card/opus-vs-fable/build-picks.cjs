// Fable 5.2's picks (P1, S3, W2, Plate) against the matching design of Opus 4.6 and Opus 5.5, grouped by format.
// node build-picks.cjs → picks.jpg. The April cards are cut from ../april-vs-now (april-d7-*.jpg).
const path = require('path'), fs = require('fs');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const U = f => 'file://' + path.join(__dirname, f);
const M = { o46: ['Opus 4.6', 'Apr', '#8f98a0'], o55: ['Opus 5.5', '2 Nov', '#e5b143'], f52: ['Fable 5.2', '14 Nov', '#57cbde'] };
const GROUPS = [
    { col: 0, title: 'Post', size: '1080 × 1350', w: 250, items: [
        ['o46', 'april-d7-portrait.jpg', 'Vertical'], ['o55', '../cards/showcase-detailed-so2-portrait.jpg', 'Showcase'], ['f52', '../fable-5.2/samples/p1-cover-story.jpg', 'P1 Cover story']] },
    { col: 0, title: 'Story', size: '1080 × 1920', w: 205, note: 'Opus 4.6 had no story format', items: [
        ['o55', '../cards/showcase-detailed-d7-story.jpg', 'Showcase'], ['f52', '../fable-5.2/samples/s3-plate.jpg', 'S3 Plate']] },
    { col: 1, title: 'Wide', size: '1200 × 630', w: 330, items: [
        ['o46', 'april-d7-horizontal.jpg', 'Horizontal, 1200 × 400'], ['o55', '../cards/showcase-detailed-so2-landscape.jpg', 'Showcase'], ['f52', '../fable-5.2/samples/w2-banner.jpg', 'W2 Banner']] },
    { col: 1, title: 'Overlay', size: 'transparent sticker', w: 230, ov: true, note: 'Opus 4.6 had no overlays', items: [
        ['o55', '../overlay/stickers/cover-so2.webp', 'Cover'], ['o55', '../overlay/stickers/cover-d7.webp', 'Cover'],
        ['f52', '../fable-5.2/overlays/plate-so2.webp', 'Plate'], ['f52', '../fable-5.2/overlays/plate-d7.webp', 'Plate']] },
];
const card = (g, [m, f, name]) => `<figure class="${g.ov ? 'ov' : ''}"><span class="tag" style="--c:${M[m][2]}"><i></i>${M[m][0]}<em>${M[m][1]}</em></span>
<img src="${U(f)}" style="width:${g.w}px"><figcaption>${name}</figcaption></figure>`;
const group = g => `<section><h2>${g.title}<span>${g.size}</span>${g.note ? `<small>${g.note}</small>` : ''}</h2><div class="row">${g.items.map(it => card(g, it)).join('')}</div></section>`;
const html = `<!doctype html><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Oxanium:wght@600;800&family=IBM+Plex+Sans:wght@400;500;600&display=swap');
*{box-sizing:border-box;margin:0}body{background:#0b0f15;color:#c6d4df;font-family:'IBM Plex Sans',sans-serif;width:max-content}
.page{padding:44px 48px 48px}
.top{display:flex;align-items:baseline;gap:16px;margin-bottom:6px}h1{font:800 44px/1 Oxanium;color:#fff}
.lede{color:#8f98a0;font-size:17px;margin-bottom:26px}
.rows{display:flex;flex-direction:column;gap:30px}.cols{display:flex;gap:56px;align-items:flex-start}.col{display:flex;flex-direction:column;gap:30px}
h2{display:flex;align-items:baseline;gap:12px;font:800 26px/1 Oxanium;color:#fff;margin-bottom:14px}
h2 span{font:500 15px 'IBM Plex Sans';color:#8f98a0}h2 small{font:500 14px 'IBM Plex Sans';color:#546270;padding-left:6px}
.row{display:flex;gap:16px;align-items:flex-start}
figure{display:flex;flex-direction:column;gap:8px}
figure img{display:block;border-radius:9px;box-shadow:0 16px 34px -16px rgba(0,0,0,.9)}
figure.ov img{border-radius:0;box-shadow:none;padding:10px;background:repeating-conic-gradient(#273241 0 25%,#2e3a4b 0 50%) 0 0/18px 18px;border-radius:10px;box-sizing:content-box}
.tag{display:inline-flex;align-items:center;gap:7px;font:700 15px Oxanium;color:#fff}.tag i{width:9px;height:9px;border-radius:3px;background:var(--c)}
.tag em{font:500 13px 'IBM Plex Sans';color:#8f98a0;font-style:normal}
figcaption{font-size:14px;color:#8f98a0}
</style><div class="page"><div class="top"><h1>Share cards: three models</h1></div>
<p class="lede">Fable 5.2’s P1, S3, W2 and Plate beside the matching design of Opus 4.6 and Opus 5.5 · Star Ocean 2 R where drawn, 7th Dragon 2020 otherwise · same scale within a format</p>
<div class="rows"><div class="cols">${group(GROUPS[0])}${group(GROUPS[1])}</div><div class="cols">${group(GROUPS[2])}${group(GROUPS[3])}</div></div></div>`;
(async () => {
    const b = await chromium.launch({ channel: 'chrome' }), p = await b.newPage({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 2 });
    const file = path.join(__dirname, 'picks.html'); fs.writeFileSync(file, html);
    await p.goto('file://' + file, { waitUntil: 'networkidle' });
    await p.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())]));
    const el = await p.$('.page');
    await el.screenshot({ path: path.join(__dirname, 'picks.jpg'), type: 'jpeg', quality: 88 });
    fs.unlinkSync(file); await b.close(); console.log('picks.jpg');
})();
