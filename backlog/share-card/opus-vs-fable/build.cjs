// Opus vs Fable 5.2 share cards, one comparison image per format: node build.cjs (PLAYWRIGHT=… for the module)
const fs = require('fs'), path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const ROOT = path.join(__dirname, '..'), U = f => 'file://' + path.join(ROOT, f);
const GAMES = { d7: '7th Dragon 2020', rof: 'Ring of Fates', so2: 'Star Ocean 2 R' };
const titleCase = s => s.replace(/(^|-)\w/g, m => m.replace('-', ' ').toUpperCase());
const opusCards = (fmt, games = ['d7']) => games.flatMap(g => ['showcase', 'trophy', 'dashboard'].flatMap(st => ['detailed', 'clean']
    .map(v => `cards/${st}-${v}-${g}-${fmt}.jpg`))).filter(f => fs.existsSync(path.join(ROOT, f)))
    .map(f => { const [, st, v, g] = path.basename(f, '.jpg').match(/^(\w+)-(\w+)-(\w+)-/); return { f, label: `${titleCase(st)} · ${v}${games.length > 1 ? ` · ${GAMES[g]}` : ''}` }; });
const fable = prefix => fs.readdirSync(path.join(ROOT, 'fable-5.2/samples')).filter(f => f.startsWith(prefix) && /^\w\d+-/.test(f))
    .sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)))
    .map(f => ({ f: `fable-5.2/samples/${f}`, label: `${f.split('-')[0].toUpperCase()} ${titleCase(f.replace(/^\w\d+-/, '').replace(/\.\w+$/, ''))}` }));
const stickers = (dir, shapes, game) => shapes.map(s => `${dir}/${s}-${game}.webp`).filter(f => fs.existsSync(path.join(ROOT, f)))
    .map(f => ({ f, label: titleCase(path.basename(f).split('-')[0]) }));

const CATS = [
    { id: 'stories', title: 'Stories', size: '1080 × 1920', w: 1080, cols: [6, 5], scale: 0.3,
      opus: opusCards('story'), fable: fable('s') },
    { id: 'posts', title: 'Posts', size: '1080 × 1350', w: 1080, cols: [6, 5], scale: 0.3,
      opus: opusCards('portrait'), fable: fable('p') },
    { id: 'wide', title: 'Wide cards', size: '1200 × 630', w: 1200, cols: [3, 4], scale: 0.43,
      opus: opusCards('landscape', ['d7', 'rof', 'so2']), fable: fable('w'), opusSub: 'Showcase is the only approved style with a wide version: detailed and clean, three games (cards/)' },
    { id: 'overlays', title: 'Overlays', size: 'transparent stickers, 3×', overlay: true, scale: 0.34,
      opus: [...stickers('overlay/stickers', ['cover', 'square', 'stack', 'stub', 'unlock', 'shelf'], 'd7'), ...stickers('overlay/stickers', ['cover', 'square', 'stack', 'stub', 'unlock'], 'legocity')],
      fable: [...stickers('fable-5.2/overlays', ['plate', 'tile', 'unlock', 'session', 'finish', 'wall'], 'd7'), ...stickers('fable-5.2/overlays', ['plate', 'tile', 'unlock', 'session', 'finish', 'wall'], 'legocity'),
        ...fs.readdirSync(path.join(ROOT, 'fable-5.2/overlays')).filter(f => f.startsWith('session-')).slice(0, 1).map(f => ({ f: `fable-5.2/overlays/${f}`, label: 'Session' }))],
      notes: ['7th Dragon 2020 (mastered) and LEGO City Undercover (beaten) on both sides; Fable’s Session shape only exists for a game with a logged sitting, so its sample is another game', 'O1–O10 (Fable’s first overlay ideas) are left out: the overlay system above replaced them'] },
];
const CSS = `@import url('https://fonts.googleapis.com/css2?family=Oxanium:wght@600;800&family=IBM+Plex+Sans:wght@400;500;600&display=swap');
*{box-sizing:border-box;margin:0}body{background:#0b0f15;color:#c6d4df;font-family:'IBM Plex Sans',sans-serif;width:2400px}
.page{padding:64px 72px 72px}
.top{display:flex;align-items:baseline;gap:20px;margin-bottom:40px}.top h1{font:800 64px/1 Oxanium;color:#fff}.top span{font:600 22px Oxanium;letter-spacing:.14em;color:#66c0f4;text-transform:uppercase}
.band{border:1px solid #1f2f3d;border-radius:18px;padding:32px 36px 36px;margin-top:28px;background:#0f151d}
.band h2{display:flex;align-items:center;gap:14px;font:800 34px Oxanium;color:#fff;margin-bottom:6px}
.band h2 i{width:14px;height:14px;border-radius:4px}.band p.sub{color:#8f98a0;font-size:19px;margin-bottom:24px}
.grid{display:grid;gap:26px 22px;align-items:start}
.cell{display:flex;flex-direction:column;gap:10px;align-items:center}
.cell img{display:block;max-width:100%;border-radius:10px;box-shadow:0 14px 34px -14px rgba(0,0,0,.9)}
.cell b{font:500 17px 'IBM Plex Sans';color:#c6d4df;text-align:center}
.ov .grid{display:flex;flex-wrap:wrap;gap:28px 30px;align-items:flex-end}
.ov .cell{padding:18px;border-radius:14px;background:repeating-conic-gradient(#273241 0 25%,#2e3a4b 0 50%) 0 0/24px 24px}
.ov .cell img{border-radius:0;box-shadow:none}
.notes{margin-top:22px;color:#8f98a0;font-size:18px;display:flex;flex-direction:column;gap:4px}`;
const band = (who, color, sub, items, cat, cols) => `<div class="band${cat.overlay ? ' ov' : ''}"><h2><i style="background:${color}"></i>${who}<span style="font:500 20px 'IBM Plex Sans';color:#8f98a0;margin-left:8px">${cat.overlay ? `${new Set(items.map(i => i.label)).size} shapes · ${items.length} stickers` : `${items.length} designs`}</span></h2><p class="sub">${sub}</p>
<div class="grid" style="${cols ? `grid-template-columns:repeat(${cols},${Math.round(cat.w * cat.scale)}px)` : ''}">${items.map(it => `<div class="cell"><img src="${U(it.f)}" data-scale="${cat.scale}"><b>${it.label}</b></div>`).join('')}</div></div>`;
(async () => {
    const b = await chromium.launch({ channel: 'chrome' });
    const page = await b.newPage({ viewport: { width: 2400, height: 1000 } });
    for (const cat of CATS) {
        const html = `<!doctype html><meta charset="utf-8"><style>${CSS}</style><div class="page"><div class="top"><h1>${cat.title}</h1><span>Opus vs Fable 5.2 · ${cat.size}</span></div>
${band('Opus', '#e5b143', cat.overlay ? 'The six story stickers (overlay/stickers)' : cat.opusSub || 'The approved cards: Showcase, Trophy and Dashboard, each detailed and clean (cards/)', cat.opus, cat, cat.cols?.[0])}
${band('Fable 5.2', '#57cbde', cat.overlay ? 'The overlay system: six shapes on one chassis (fable-5.2/overlays)' : 'Ten designs, each for one use (fable-5.2/samples)', cat.fable, cat, cat.cols?.[1])}
${cat.notes ? `<div class="notes">${cat.notes.map(n => `<span>${n}</span>`).join('')}</div>` : ''}</div>
<script>for(const i of document.images){const s=+i.dataset.scale;const set=()=>{i.style.width=i.naturalWidth*s+'px'};i.complete?set():i.onload=set}</script>`;
        const file = path.join(__dirname, `${cat.id}.html`);
        fs.writeFileSync(file, html);
        await page.goto('file://' + file, { waitUntil: 'networkidle' });
        await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode().catch(() => {}))]));
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(__dirname, `${cat.id}.jpg`), fullPage: true, type: 'jpeg', quality: 86 });
        fs.unlinkSync(file);
        console.log(cat.id, cat.opus.length, 'vs', cat.fable.length);
    }
    await b.close();
})();
