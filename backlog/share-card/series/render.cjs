// Series share-card mockups: writes data.js from the repo's data (after `npm run data:pull`), then shoots series.html
// with headless Chrome at each card's exact size (same approach as ../wall-v2/render.cjs).
//   node render.cjs [a|b|c|d …] [sheet] [data]     needs Chrome, the network (game art, Oxanium) and the repo's sharp
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../../..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sharp = require(path.join(ROOT, 'node_modules/sharp'));
// Sample series: rich (three platforms), rich with sub-series, huge and sparse, small, huge and barely started
const SERIES = { so: 'Star Ocean', loh: 'The Legend of Heroes', ff: 'Final Fantasy', bl: 'Borderlands', mm: 'Mega Man' };
const NAMES = { a: 'lead', b: 'shelf', c: 'years', d: 'branches' };
const KINDS = { a: ['story', 'wide'], b: ['post', 'wide'], c: ['story', 'wide'], d: ['post', 'wide'] };
const FOR = { a: ['so', 'loh', 'ff', 'bl'], b: ['so', 'loh', 'ff', 'bl'], c: ['so', 'loh', 'ff', 'bl'], d: ['loh', 'ff', 'mm'] };   // D needs sub-series
const SIZE = { story: [1080, 1920], post: [1080, 1350], wide: [1200, 630] };
const out = __dirname + '/samples', page = 'file://' + __dirname + '/series.html', args = process.argv.slice(2);

// series-games.json is the model (what the Series page reads). Added per started game from its own file:
// `first` (ms of the first unlock), RA `shot` (in-game screenshot), Steam `headerUrl` when the banner moved.
const read = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const ms = s => Date.parse(/^\d{4}-\d{2}-\d{2} \d/.test(s) ? s.replace(' ', 'T') + 'Z' : s);
const all = read('data/hub/series-games.json').series;
const series = Object.entries(SERIES).map(([key, name]) => { const s = all.find(x => x.name === name);
  const games = s.games.map(g => { const o = { key: g.key, p: g.p, id: g.id, title: g.title, console: g.console, icon: g.icon, unlocked: g.unlocked, total: g.total, minutes: g.minutes, beaten: !!g.beaten, lastMs: g.lastMs };
    if (g.p !== 'ra') o.art = g.art;                       // RA `art` is SteamGridDB (no CORS): never on a card
    if (!(g.unlocked > 0)) return o;
    const f = read(`data/${g.p}/games/${g.id}.json`), list = Array.isArray(f.achievements) ? f.achievements : Object.values(f.achievements);
    const dates = list.map(a => a.unlockedAt || a.dateEarnedHardcore || a.dateEarned).filter(Boolean).map(ms).filter(t => t > 0).sort((a, b) => a - b);
    if (dates.length) o.first = dates[0];
    if (g.p === 'ra' && f.imageIngame && !/000002\.png$/.test(f.imageIngame)) o.shot = 'https://media.retroachievements.org' + f.imageIngame;
    if (g.p === 'steam' && f.headerUrl) o.headerUrl = f.headerUrl;
    return o; });
  return { key, id: s.id, name: s.name, cover: s.cover, games, groups: s.groups }; });
fs.writeFileSync(__dirname + '/data.js', '// Written by render.cjs from data/hub/series-games.json and the game files (real data)\nwindow.SERIES = ' + JSON.stringify({ user: read('data/hub/config.json').username, series }) + ';\n');
console.log('data.js');

const shot = async (url, w, h, file) => { const tmp = file + '.png';
  // Chrome sometimes never returns when an image host stalls: give up after 60 s and try again (3 times)
  for (let i = 0; ; i++) try { execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--window-size=${w},${h}`, '--virtual-time-budget=15000', `--screenshot=${tmp}`, url], { stdio: 'ignore', timeout: 60000, killSignal: 'SIGKILL' }); break; }
    catch (e) { if (i === 2) { console.log('FAILED ' + path.basename(file)); return; } }
  await sharp(tmp).jpeg({ quality: 88 }).toFile(file); fs.unlinkSync(tmp); console.log(path.basename(file)); };
(async () => {
  if (args.length === 1 && args[0] === 'data') return;
  fs.mkdirSync(out, { recursive: true });
  const ds = args.filter(a => NAMES[a]), only = args.filter(a => SERIES[a]), everything = !args.length;
  for (const d of ds.length ? ds : everything || only.length ? Object.keys(NAMES) : []) for (const s of FOR[d]) for (const k of KINDS[d]) { if (only.length && !only.includes(s)) continue;
    await shot(`${page}?d=${d}&s=${s}&k=${k}`, ...SIZE[k], `${out}/${d}-${NAMES[d]}-${s}-${k}.jpg`); }
  if (everything || args.includes('sheet')) await shot(page, 2000, +process.env.SHEET_H || 4000, out + '/sheet.jpg');
})();
