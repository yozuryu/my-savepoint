// One game, one share card per model: Opus 4.6 (April branch), Opus 5.5 (approved set), Fable 5.2. node build-overview.cjs
// april-d7-portrait.jpg is the April card cut from ../april-vs-now/7th-dragon-vertical-vs-portrait.jpg
const path = require('path'), fs = require('fs');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const U = f => 'file://' + path.join(__dirname, f);
const COLS = [
    { model: 'Opus 4.6', when: 'April 2026', what: 'The share-gamecard branch, never merged', f: 'april-d7-portrait.jpg', color: '#8f98a0' },
    { model: 'Opus 5.5', when: '2 Nov 2026', what: 'Showcase, detailed: the approved card', f: '../cards/showcase-detailed-d7-portrait.jpg', color: '#e5b143' },
    { model: 'Fable 5.2', when: '14 Nov 2026', what: 'P3 Trading card: its post for an RA mastery', f: '../fable-5.2/samples/p3-trading-card.jpg', color: '#57cbde' },
];
const html = `<!doctype html><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Oxanium:wght@600;800&family=IBM+Plex+Sans:wght@400;500;600&display=swap');
*{box-sizing:border-box;margin:0}body{background:#0b0f15;color:#c6d4df;font-family:'IBM Plex Sans',sans-serif;width:2160px}
.page{padding:64px 72px 60px}.top{display:flex;align-items:baseline;gap:20px;margin-bottom:12px}
h1{font:800 60px/1 Oxanium;color:#fff}.top span{font:600 21px Oxanium;letter-spacing:.14em;color:#66c0f4;text-transform:uppercase}
.lede{color:#8f98a0;font-size:21px;margin-bottom:40px}
.row{display:grid;grid-template-columns:repeat(3,600px);gap:60px;align-items:start}
.col{display:flex;flex-direction:column;gap:18px}
.head{display:flex;flex-direction:column;gap:6px;padding-left:16px;border-left:4px solid var(--c)}
.head b{font:800 36px/1 Oxanium;color:#fff}.head i{font:600 17px Oxanium;letter-spacing:.12em;text-transform:uppercase;color:var(--c);font-style:normal}
.head span{font-size:18px;color:#8f98a0}
.col img{width:600px;display:block;border-radius:12px;box-shadow:0 24px 50px -20px rgba(0,0,0,.9)}
</style><div class="page"><div class="top"><h1>One game, three models</h1><span>Share card · 1080 × 1350</span></div>
<p class="lede">7th Dragon 2020, mastered in hardcore on RetroAchievements: the same game in each model's main card, shown at the same scale</p>
<div class="row">${COLS.map(c => `<div class="col" style="--c:${c.color}"><div class="head"><i>${c.when}</i><b>${c.model}</b><span>${c.what}</span></div><img src="${U(c.f)}"></div>`).join('')}</div></div>`;
(async () => {
    const b = await chromium.launch({ channel: 'chrome' }), p = await b.newPage({ viewport: { width: 2160, height: 1000 } });
    const file = path.join(__dirname, 'overview.html'); fs.writeFileSync(file, html);
    await p.goto('file://' + file, { waitUntil: 'networkidle' });
    await p.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())]));
    await p.screenshot({ path: path.join(__dirname, 'three-models.jpg'), fullPage: true, type: 'jpeg', quality: 88 });
    fs.unlinkSync(file); await b.close(); console.log('three-models.jpg');
})();
