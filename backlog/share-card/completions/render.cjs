// Completions share-card mockups (timeline style, one card per year): writes data.js from the repo's data (after `npm run data:pull`)
// by the Completions page's rules, then shoots completions.html with headless Chrome at each card's exact size
// (same approach as ../analytics/render.cjs).
//   node render.cjs [a|b …] [y26|y17|all|…] [story|post|wide] [sheet] [picker] [data] [check]     needs Chrome, the network (game art, Oxanium) and the repo's sharp
// Rules repeated from completions/app.js: RA awards (mastery + hardcore beaten), Steam / Xbox perfectGames and beaten.json,
// dedupeCompletions (a beaten entry goes only when the same game was completed in the same calendar year), hidden games out,
// days / months / years in the owner's timezone (the page uses the viewer's, which is the owner's here).
process.env.TZ = 'Asia/Jakarta';
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../../..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const NAMES = { a: 'timeline', b: 'months' }, KINDS = ['story', 'post', 'wide'];
const SIZE = { story: [1080, 1920], post: [1080, 1350], wide: [1200, 630] };
const TODAY = process.env.TODAY || '2026-12-13';
// Sample sets: every one is a real year or a real filter of the page, nothing invented
const SETS = [
  { key: 'y26', year: 2026, note: '2026, the running year' },
  { key: 'y17', year: 2017, note: '2017, the fullest year' },
  { key: 'y23', year: 2023, note: '2023, all beaten, mostly Xbox' },
  { key: 'y24', year: 2024, note: '2024, three platforms' },
  { key: 'y25', year: 2025, note: '2025, five games' },
  { key: 'y19', year: 2019, note: '2019, a thin year' },
  { key: 'y21', year: 2021, note: '2021, one game' },
  { key: 'all', year: null, note: 'All years' },
  { key: 'ra', year: null, platform: 'ra', note: 'RetroAchievements only, all years' },
  { key: 'st', year: null, platform: 'steam', note: 'Steam only, all years' },
  { key: 'ra26', year: 2026, platform: 'ra', note: 'RetroAchievements only, 2026' },
  { key: 'xb', year: null, platform: 'xbox', note: 'Xbox only, all years' },
];
const FOR = { a: SETS.map(s => s.key), b: ['y26', 'y17', 'y23', 'y24', 'y19', 'y21', 'all', 'ra', 'st'] };
const out = __dirname + '/samples', page = 'file://' + __dirname + '/completions.html', args = process.argv.slice(2);

const read = (f, d = null) => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')); } catch { return d; } };
const RA = 'https://media.retroachievements.org', SCDN = 'https://shared.akamai.steamstatic.com/community_assets/images/apps';
const hidden = new Set(read('data/hub/hidden-games.json', {}).games || []);
const rp = read('data/ra/profile.json'), sp = read('data/steam/profile.json'), xp = read('data/xbox/profile.json', {});
const sBeaten = read('data/steam/beaten.json', { games: [] }).games, xBeaten = read('data/xbox/beaten.json', { games: [] }).games;
const sIdx = read('data/steam/games/index.json', { achievementProgress: {} }).achievementProgress, xIdx = read('data/xbox/games/index.json', { achievementProgress: {} }).achievementProgress;
const totals = Object.fromEntries((rp.gameAwardsAndProgress?.results || []).map(g => [g.gameId, g.maxPossible]));
const noImg = p => !p || /00000[12]\.png$/.test(p);
// The rarest achievement of a completed Steam / Xbox game (completions/app.js loadRarest: lowest globalPct of the game's own file)
const rarestOf = (p, id) => { const f = read(`data/${p}/games/${id}.json`, {}), list = (Array.isArray(f.achievements) ? f.achievements : Object.values(f.achievements || {})).filter(a => a.globalPct != null && a.unlocked !== false);
  const a = list.sort((x, y) => x.globalPct - y.globalPct)[0]; return a ? { n: a.displayName || a.name, r: a.globalPct } : null; };

// ── Normalise (completions/app.js normalizeRA / Steam / Xbox) ──
const L = [];
for (const a of rp.pageAwards.visibleUserAwards) { const top = a.awardType === 'Mastery/Completion'; if (!top && !(a.awardType === 'Game Beaten' && a.awardDataExtra === 1)) continue;
  L.push({ p: 'ra', id: String(a.awardData), top, at: a.awardedAt, name: a.title, console: a.consoleName, icon: RA + a.imageIcon, noIcon: noImg(a.imageIcon), shot: noImg(a.imageIngame) ? null : RA + a.imageIngame, hc: a.awardDataExtra === 1,
    pt: a.playtime || 0, total: totals[a.awardData] ?? null, fact: top ? (a.rarest ? { n: a.rarest.name, r: a.rarest.pct } : null) : (a.winCondition ? { n: a.winCondition.name, r: a.winCondition.pct } : null) }); }
const steamArt = id => ({ headerUrl: sIdx[id]?.headerUrl || null, coverUrl: sIdx[id]?.coverUrl || null });
for (const g of sp.perfectGames || []) L.push({ p: 'steam', id: String(g.appId), top: true, at: g.completedAt, name: g.gameName, ...steamArt(g.appId), headerUrl: g.headerUrl || steamArt(g.appId).headerUrl, pt: g.playtimeForever || 0, total: g.total, fact: rarestOf('steam', g.appId) });
for (const g of sBeaten) L.push({ p: 'steam', id: String(g.appId), top: false, at: g.beatenAt, name: g.gameName, ...steamArt(g.appId), headerUrl: g.headerUrl || steamArt(g.appId).headerUrl, pt: g.playtimeForever || 0, total: g.total, fact: g.winConditionName ? { n: g.winConditionName, r: g.winCondGlobalPct } : null });
for (const g of xp.perfectGames || []) L.push({ p: 'xbox', id: String(g.titleId), top: true, at: g.completedAt, name: g.gameName, icon: g.iconUrl, hero: g.heroUrl || xIdx[g.titleId]?.heroUrl || null, pt: 0, total: g.total, fact: rarestOf('xbox', g.titleId) });
for (const g of xBeaten) L.push({ p: 'xbox', id: String(g.titleId), top: false, at: g.beatenAt, name: g.gameName, icon: g.iconUrl, hero: g.heroUrl || null, pt: 0, total: g.total, fact: g.winConditionName ? { n: g.winConditionName, r: g.winCondGlobalPct } : null });
for (const e of L) { const d = new Date(e.at); e.ms = d.getTime(); e.y = d.getFullYear(); e.mo = d.getMonth(); e.day = d.getDate(); }
// ── Dedupe (completions/app.js dedupeCompletions), hidden games out, newest first ──
const keyOf = e => `${e.p}-${e.id}`, done = new Map();
for (const e of L) if (e.top && !done.has(keyOf(e))) done.set(keyOf(e), e);
const seen = new Set();
const pool = [...done.values(), ...L.filter(e => { if (e.top) return false; const d = done.get(keyOf(e)); return !d || (d.y != null && d.y !== e.y); }).filter(e => !seen.has(keyOf(e)) && seen.add(keyOf(e)))]
  .filter(e => e.ms && !hidden.has(`${e.p}:${e.id}`)).sort((a, b) => b.ms - a.ms);

const NOW = new Date(TODAY + 'T12:00:00'), PLAT = { ra: 'RetroAchievements', steam: 'Steam', xbox: 'Xbox' };
function build({ key, year, platform = 'all', note }) {
  const inPlat = pool.filter(e => platform === 'all' || e.p === platform), items = inPlat.filter(e => year == null || e.y === year);
  const ys = [...new Set(inPlat.map(e => e.y))].sort((a, b) => b - a);
  return { key, note, year, plat: platform, platName: PLAT[platform] || null, running: year === NOW.getFullYear(), nowYear: NOW.getFullYear(), nowMonth: NOW.getMonth(),
    top: items.filter(e => e.top).length, beaten: items.filter(e => !e.top).length, minutes: items.reduce((a, e) => a + e.pt, 0),
    // what the year picker lists: every year with something to show under the page's filters
    years: ys.map(y => ({ y, n: inPlat.filter(e => e.y === y).length })), total: inPlat.length, items };
}
const data = SETS.map(build);
fs.writeFileSync(__dirname + '/data.js', '// Written by render.cjs from data/ (real data, Completions rules, ' + process.env.TZ + ')\nwindow.CP = ' + JSON.stringify({ user: read('data/hub/config.json').username, today: TODAY, sets: data }) + ';\n');
if (!args.includes('check')) for (const b of data) console.log(`${b.key.padEnd(5)} ${String(b.items.length).padStart(2)} finished · ★ ${b.top} · beaten ${b.beaten} · ${Math.round(b.minutes / 60)}h · ra ${b.items.filter(e => e.p === 'ra').length} steam ${b.items.filter(e => e.p === 'steam').length} xbox ${b.items.filter(e => e.p === 'xbox').length}` +
  (b.year ? ` · months ${[...new Set(b.items.map(e => e.mo))].length} (most in one: ${Math.max(0, ...Array.from({ length: 12 }, (_, m) => b.items.filter(e => e.mo === m).length))})` : ` · years ${b.years.map(y => `${y.y}:${y.n}`).join(' ')}`));

const shot = async (url, w, h, file, scale = 1) => { const tmp = file + '.png', sharp = require(path.join(ROOT, 'node_modules/sharp'));
  for (let i = 0; ; i++) try { execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--force-device-scale-factor=${scale}`, `--window-size=${w},${h}`, '--virtual-time-budget=15000', `--screenshot=${tmp}`, url], { stdio: 'ignore', timeout: 60000, killSignal: 'SIGKILL' }); break; }
    catch (e) { if (i === 2) { console.log('FAILED ' + path.basename(file)); return; } }
  await sharp(tmp).jpeg({ quality: 88 }).toFile(file); fs.unlinkSync(tmp); console.log(path.basename(file)); };
(async () => {
  if (args.length === 1 && args[0] === 'data') return;
  if (args[0] === 'check') {   // every card: anything outside its safe box, text under the smallest size, a picture that failed?  node render.cjs check
    let n = 0; for (const d of Object.keys(NAMES)) for (const s of FOR[d]) for (const k of KINDS) { let dom = ''; n++;
      try { dom = execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', `--window-size=${SIZE[k][0]},${SIZE[k][1]}`, '--virtual-time-budget=15000', '--dump-dom', `${page}?d=${d}&s=${s}&k=${k}&check=1`], { timeout: 60000, killSignal: 'SIGKILL', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 }).toString(); } catch {}
      const m = dom.match(/data-over="([^"]*)"/); if (!m || m[1] !== 'ok') console.log(`${d}-${s}-${k}: ${m ? m[1] : 'no result'}`); }
    console.log(`checked ${n} cards`); return; }
  fs.mkdirSync(out, { recursive: true });
  const ds = args.filter(a => NAMES[a]), only = args.filter(a => SETS.some(s => s.key === a)), kinds = args.filter(a => SIZE[a]), everything = !args.length;
  for (const d of ds.length ? ds : everything || only.length || kinds.length ? Object.keys(NAMES) : []) for (const s of FOR[d]) for (const k of KINDS) { if (only.length && !only.includes(s)) continue; if (kinds.length && !kinds.includes(k)) continue;
    await shot(`${page}?d=${d}&s=${s}&k=${k}`, ...SIZE[k], `${out}/${d}-${NAMES[d]}-${s}-${k}.jpg`); }
  if (everything || args.includes('sheet')) await shot(page, 2000, +process.env.SHEET_H || 9000, out + '/sheet.jpg');
  if (everything || args.includes('picker')) await shot(page + '?picker=1', 1500, 1000, out + '/picker.jpg', 2);
})();
