// Analytics share-card mockups: writes data.js from the repo's data (after `npm run data:pull`) by the Analytics page's rules,
// then shoots analytics.html with headless Chrome at each card's exact size (same approach as ../series/render.cjs).
//   node render.cjs [a|b|c|d|e …] [d30|m3|yr|all|…] [sheet] [data]     needs Chrome, the network (game art, Oxanium) and the repo's sharp
// Rules repeated from analytics/app.js: local days and hours in the owner's timezone, farms and hidden games out, idle games'
// playtime out, a session belongs to the period of its end day, minutes split across local days (top games) and local hours (rhythm).
process.env.TZ = 'Asia/Jakarta';
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../../..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const NAMES = { a: 'clock', b: 'week', c: 'lead', d: 'bands', e: 'rarest' };
const KINDS = { a: ['story', 'post', 'wide'], b: ['story', 'post', 'wide'], c: ['story', 'post', 'wide'], d: ['story', 'post', 'wide'], e: ['story', 'post', 'wide'] };
const SIZE = { story: [1080, 1920], post: [1080, 1350], wide: [1200, 630] };
// Sample periods. `today` moves the window (edge cases are real windows of the same data, not made-up numbers)
const TODAY = process.env.TODAY || '2026-12-08';
const SETS = [
  { key: 'd30', period: '30d', note: 'Last 30 days' },
  { key: 'm3', period: '3m', note: '3 months' },
  { key: 'yr', period: 'year', note: 'This year (playtime since 26 Mar)' },
  { key: 'all', period: 'all', note: 'All time (playtime since 26 Mar 2026)' },
  { key: 'thin', period: '30d', today: '2026-07-13', note: 'Thin: the 30 days to 13 Jul 2026' },
  { key: 'one', period: '30d', today: '2026-08-29', note: 'Mostly one game: the 30 days to 29 Aug 2026' },
  { key: 'ra', period: '3m', platform: 'ra', note: 'RetroAchievements only, 3 months' },
  { key: 'xb', period: 'all', platform: 'xbox', note: 'Xbox only, all time (no playtime)' },
];
const FOR = { a: ['d30', 'm3', 'yr', 'thin', 'one'], b: ['m3', 'yr', 'd30'], c: ['d30', 'm3', 'yr', 'one', 'ra', 'thin'], d: ['d30', 'm3', 'yr', 'one', 'ra'], e: ['d30', 'm3', 'yr', 'all', 'xb', 'ra', 'thin'] };
const out = __dirname + '/samples', page = 'file://' + __dirname + '/analytics.html', args = process.argv.slice(2);

const read = (f, d = null) => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')); } catch { return d; } };
const pad = n => String(n).padStart(2, '0');
const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const keyToDate = k => new Date(k + 'T12:00:00');
const addDays = (k, n) => { const d = keyToDate(k); d.setDate(d.getDate() + n); return dayKey(d); };
const ms = s => Date.parse(/^\d{4}-\d{2}-\d{2} \d/.test(s) ? s.replace(' ', 'T') + 'Z' : s);
const median = a => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const RA = 'https://media.retroachievements.org', SCDN = 'https://shared.akamai.steamstatic.com/community_assets/images/apps';
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// ── Load (analytics/app.js loadAll) ──
const idle = new Set(read('data/hub/idle-games.json', {}).games || []), hidden = new Set(read('data/hub/hidden-games.json', {}).games || []);
const fm = read('data/hub/farm-games.json', {}), notFarm = new Set(fm.notFarms || []);
const sIdx = read('data/steam/games/index.json').achievementProgress, xIdx = read('data/xbox/games/index.json', { achievementProgress: {} }).achievementProgress, rIdx = read('data/ra/games/index.json').games;
const rGame = id => (Array.isArray(rIdx) ? rIdx.find(g => String(g.id) === String(id)) : rIdx[id]);
const farms = new Set([...Object.entries(sIdx).filter(([, g]) => g.unlocked >= 10 && g.unlocked / Math.max((g.playtimeForever ?? 0) / 60, 0.1) > 15).map(([id]) => 'steam:' + id).filter(k => !notFarm.has(k)), ...(fm.farms || [])]);
const meta = {}, sessions = [], unlocks = [];
for (const p of ['ra', 'steam']) for (let y = 2026; y <= +TODAY.slice(0, 4); y++) { const f = read(`data/${p}/playtime/${y}.json`); if (!f) continue;
  for (const [id, g] of Object.entries(f.games)) meta[p + ':' + id] = { name: g.name, icon: p === 'ra' ? RA + g.icon : g.icon, console: g.console };
  for (const s of f.sessions) { const endMs = ms(s.end); sessions.push({ p, id: String(s.gameId), k: p + ':' + s.gameId, startMs: Math.min(ms(s.start), endMs), endMs, minutes: s.minutes }); } }
for (const p of ['ra', 'steam', 'xbox']) for (const y of Object.keys(read(`data/${p}/history/index.json`, { years: {} }).years))
  for (const u of read(`data/${p}/history/${y}.json`).unlocks) { const t = ms(u.t); unlocks.push({ ...u, v: u.p ?? null, p, g: String(u.g), k: p + ':' + u.g, ms: t, key: dayKey(new Date(t)) }); }
for (const [id, g] of Object.entries(sIdx)) meta['steam:' + id] ??= { name: g.gameName, icon: g.iconUrl };
for (const [id, g] of Object.entries(xIdx)) meta['xbox:' + id] = { name: g.gameName, icon: g.iconUrl };
for (const g of Array.isArray(rIdx) ? rIdx : Object.values(rIdx)) meta['ra:' + g.id] ??= { name: g.title, icon: RA + g.imageIcon, console: g.consoleName };
// Completions (for the ★ on a top game finished in the period)
const rp = read('data/ra/profile.json'), sp = read('data/steam/profile.json'), xp = read('data/xbox/profile.json', {});
const completions = [...rp.pageAwards.visibleUserAwards.filter(a => /Mastery/.test(a.awardType)).map(a => ({ k: 'ra:' + a.awardData, ms: ms(a.awardedAt) })),
  ...(sp.perfectGames || []).map(g => ({ k: 'steam:' + g.appId, ms: ms(g.completedAt) })), ...(xp.perfectGames || []).map(g => ({ k: 'xbox:' + g.titleId, ms: ms(g.completedAt) }))].filter(c => c.ms);

const sessionDays = list => list.flatMap(s => { const parts = []; if (!(s.endMs > s.startMs)) parts.push({ key: dayKey(new Date(s.endMs)), ms: 0 });
  for (let t = s.startMs; t < s.endMs;) { const d = new Date(t), next = Math.min(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime(), s.endMs); parts.push({ key: dayKey(d), ms: next - t }); t = next; }
  const span = parts.reduce((a, x) => a + x.ms, 0); return parts.map(x => ({ key: x.key, minutes: span ? s.minutes * (x.ms / span) : s.minutes, s })); });
const hourGrid = list => { const grid = Array.from({ length: 7 }, () => Array(24).fill(0));
  for (const s of list) { const span = s.endMs - s.startMs; if (span <= 0) { const d = new Date(s.endMs); grid[(d.getDay() + 6) % 7][d.getHours()] += s.minutes; continue; }
    for (let t = s.startMs; t < s.endMs;) { const d = new Date(t), next = Math.min(new Date(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours() + 1).getTime(), s.endMs); grid[(d.getDay() + 6) % 7][d.getHours()] += s.minutes * ((next - t) / span); t = next; } }
  return grid; };
const allDays = sessionDays(sessions), trackingKey = allDays.reduce((m, d) => (d.key < m ? d.key : m), TODAY), firstUnlockKey = unlocks.reduce((m, u) => (u.key < m ? u.key : m), TODAY);

// ── Art (the share rules: every host sends CORS; never data/ra/art.json, which is SteamGridDB) ──
const gameFile = {}; const gf = (p, id) => gameFile[p + ':' + id] ??= read(`data/${p}/games/${id}.json`, {});
const art = k => { const [p, id] = k.split(':'), m = meta[k] || {};
  if (p === 'steam') return { headerUrl: sIdx[id]?.headerUrl || null };
  if (p === 'xbox') return { hero: xIdx[id]?.heroUrl || null };
  const f = gf('ra', id), shot = f.imageIngame && !/00000[12]\.png$/.test(f.imageIngame) ? RA + f.imageIngame : null;
  return { shot, noIcon: /00000[12]\.png$/.test(m.icon || '') }; };
const badge = u => { const f = gf(u.p, u.g), list = Array.isArray(f.achievements) ? f.achievements : Object.values(f.achievements || {});
  if (u.p === 'ra') { const a = list.find(x => String(x.id) === String(u.a)); return a ? { img: `${RA}/Badge/${a.badgeName}.png`, d: a.description } : {}; }
  const a = list.find(x => String(x.apiName) === String(u.a)); if (!a) return {};
  return { img: u.p === 'steam' ? (a.iconUrl ? `${SCDN}/${u.g}/${a.iconUrl}` : null) : a.iconUrl, d: a.description || '' }; };

// ── One period (analytics/app.js `view`) ──
function build({ key, period, platform = 'all', today = TODAY, note }) {
  const T = keyToDate(today), mStart = n => dayKey(new Date(T.getFullYear(), T.getMonth() - n, 1, 12));
  const startKey = period === '30d' ? addDays(today, -29) : period === '3m' ? mStart(2) : period === '12m' ? mStart(11) : period === 'year' ? `${T.getFullYear()}-01-01` : firstUnlockKey, endKey = today;
  const inR = k => k >= startKey && k <= endKey;
  const keep = k => (platform === 'all' || k.startsWith(platform + ':')) && !farms.has(k) && !hidden.has(k), keepPlay = k => keep(k) && !idle.has(k);
  const days = allDays.filter(x => keepPlay(x.s.k) && inR(x.key)), pS = sessions.filter(s => keepPlay(s.k) && inR(dayKey(new Date(s.endMs)))), pU = unlocks.filter(u => keep(u.k) && inR(u.key));
  const minutes = days.reduce((a, x) => a + x.minutes, 0);
  const mon = d => keyToDate(d).toLocaleDateString('en-GB', { month: 'short' }), dm = d => keyToDate(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  const label = period === '30d' ? 'Last 30 days' : period === '3m' ? `${mon(startKey)} to ${mon(endKey)} ${T.getFullYear()}` : period === '12m' ? 'Last 12 months' : period === 'year' ? `${T.getFullYear()}${today.endsWith('-12-31') ? '' : ' so far'}` : 'All time';
  const since = startKey < trackingKey ? keyToDate(trackingKey).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: period === 'all' ? 'numeric' : undefined }) : null;
  const base = { key, note, period, platform, label, from: startKey, to: endKey, range: `${dm(startKey)} to ${dm(endKey)}`, since, minutes: Math.round(minutes), sessions: pS.length, unlocks: pU.length,
    active: new Set([...days.filter(x => x.minutes >= 1).map(x => x.key), ...pU.map(u => u.key)]).size };

  // Rhythm
  const grid = hourGrid(pS), flat = grid.flat(), total = flat.reduce((a, v) => a + v, 0), share = v => (total ? Math.round(v / total * 100) : 0);
  let peakAt = 0; for (let i = 1; i < 168; i++) if (flat[i] + flat[(i + 1) % 168] > flat[peakAt] + flat[(peakAt + 1) % 168]) peakAt = i;
  const peakMin = flat[peakAt] + flat[(peakAt + 1) % 168], wd = grid.map(r => r.reduce((a, v) => a + v, 0)), fav = wd.indexOf(Math.max(...wd));
  const startMins = pS.map(s => { const d = new Date(s.startMs); return (d.getHours() * 60 + d.getMinutes() - 300 + 1440) % 1440; });
  const PARTS = [['Morning', '05–12', [5, 6, 7, 8, 9, 10, 11]], ['Afternoon', '12–17', [12, 13, 14, 15, 16]], ['Evening', '17–22', [17, 18, 19, 20, 21]], ['Night', '22–05', [22, 23, 0, 1, 2, 3, 4]]];
  const dayTotals = {}; for (const x of days) dayTotals[x.key] = (dayTotals[x.key] || 0) + x.minutes;
  const busiest = Object.entries(dayTotals).reduce((m, e) => (!m || e[1] > m[1] ? e : m), null);
  const rhythm = !total ? null : { total: Math.round(total), grid: grid.map(r => r.map(v => Math.round(v))), hours: Array.from({ length: 24 }, (_, h) => Math.round(grid.reduce((a, r) => a + r[h], 0))),
    peak: { day: Math.floor(peakAt / 24), hour: peakAt % 24, share: share(peakMin), minutes: Math.round(peakMin) }, weekdays: wd.map(v => Math.round(v)), fav, favShare: share(wd[fav]),
    weekend: share(wd[5] + wd[6]), late: share(grid.reduce((a, r) => a + r[0] + r[1] + r[2] + r[3] + r[4], 0)), start: startMins.length ? Math.round(median(startMins) + 300) % 1440 : null,
    parts: PARTS.map(([name, range, hs]) => ({ name, range, share: share(grid.reduce((a, r) => a + hs.reduce((b, h) => b + r[h], 0), 0)) })),
    busiest: busiest && { day: dm(busiest[0]), minutes: Math.round(busiest[1]) } };

  // Top games (most played), with days played, unlocks in the period and whether it was completed in it
  const per = {}; const G = k => (per[k] ??= { k, minutes: 0, days: new Set(), unlocks: 0 });
  for (const x of days) { const g = G(x.s.k); g.minutes += x.minutes; if (x.minutes > 0) g.days.add(x.key); }
  for (const u of pU) G(u.k).unlocks++;
  const done = new Set(completions.filter(c => inR(dayKey(new Date(c.ms)))).map(c => c.k));
  const played = Object.values(per).filter(g => g.minutes >= 1).sort((a, b) => b.minutes - a.minutes);
  const top = played.slice(0, 5).map(g => { const [p, id] = g.k.split(':'), m = meta[g.k] || {}; return { p, id, name: m.name ?? '#' + id, console: m.console, icon: m.icon, m: Math.round(g.minutes), share: minutes ? g.minutes / minutes * 100 : 0, days: g.days.size, unlocks: g.unlocks, done: done.has(g.k), ...art(g.k) }; });
  const games = { count: played.length, top, rest: Math.round(played.slice(5).reduce((a, g) => a + g.minutes, 0)) };

  // Rarest finds (the page: every unlock with a rarity, lowest first), plus the tier counts of the period
  const withR = pU.filter(u => u.r != null), tiers = [5, 10, 25, 50, Infinity].map(() => 0);
  for (const u of withR) tiers[[5, 10, 25, 50, Infinity].findIndex(m => u.r < m)]++;
  const seen = new Set();   // one unlock per game (fable-5.2 P8 'Rarest five'): the page's list can be one game five times
  const rarest = [...withR].sort((a, b) => a.r - b.r).filter(u => !seen.has(u.k) && seen.add(u.k)).slice(0, 6).map(u => { const m = meta[u.k] || {}; return { p: u.p, id: u.g, n: u.n, r: u.r, v: u.v, t: u.ms, game: m.name ?? '#' + u.g, console: m.console, icon: m.icon, ...badge(u), ...art(u.k) }; });
  return { ...base, rhythm, games, rare: { list: rarest, tiers, rated: withR.length, platforms: [...new Set(pU.map(u => u.p))] } };
}

if (args.includes('scan')) {   // find edge-case windows: node render.cjs scan
  for (let k = '2026-04-25'; k <= TODAY; k = addDays(k, 7)) { const b = build({ key: 'x', period: '30d', today: k }); console.log(k, b.minutes, 'min', b.sessions, 'sess', b.unlocks, 'unl', b.games.count, 'games', b.games.top.slice(0, 2).map(g => `${g.name} ${Math.round(g.share)}%`).join(', ')); }
  process.exit(0); }
const data = SETS.map(build);
fs.writeFileSync(__dirname + '/data.js', '// Written by render.cjs from data/ (real data, Analytics rules, ' + process.env.TZ + ')\nwindow.AN = ' + JSON.stringify({ user: read('data/hub/config.json').username, today: TODAY, sets: data }) + ';\n');
for (const b of data) console.log(`${b.key.padEnd(5)} ${b.from} → ${b.to}  ${Math.floor(b.minutes / 60)}h ${b.minutes % 60}m · ${b.sessions} sessions · ${b.unlocks} unlocks · ${b.active} active days` +
  (b.rhythm ? ` | peak ${WEEKDAYS[b.rhythm.peak.day]} ${pad(b.rhythm.peak.hour)}–${pad((b.rhythm.peak.hour + 2) % 24)} ${b.rhythm.peak.share}% · fav ${WEEKDAYS[b.rhythm.fav]} ${b.rhythm.favShare}% · weekend ${b.rhythm.weekend}% · late ${b.rhythm.late}% · start ${pad(Math.floor(b.rhythm.start / 60))}:${pad(b.rhythm.start % 60)}` : '') +
  `\n      top: ${b.games.top.map(g => `${g.name} ${Math.floor(g.m / 60)}h${g.m % 60}m ${Math.round(g.share)}%`).join(' · ')} (${b.games.count} games)\n      rare: ${b.rare.list.map(u => `${u.n} ${u.r}%`).join(' · ')} | tiers ${b.rare.tiers}`);

const shot = async (url, w, h, file) => { const tmp = file + '.png', sharp = require(path.join(ROOT, 'node_modules/sharp'));
  for (let i = 0; ; i++) try { execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--window-size=${w},${h}`, '--virtual-time-budget=15000', `--screenshot=${tmp}`, url], { stdio: 'ignore', timeout: 60000, killSignal: 'SIGKILL' }); break; }
    catch (e) { if (i === 2) { console.log('FAILED ' + path.basename(file)); return; } }
  await sharp(tmp).jpeg({ quality: 88 }).toFile(file); fs.unlinkSync(tmp); console.log(path.basename(file)); };
(async () => {
  if (args.length === 1 && args[0] === 'data') return;
  if (args[0] === 'check') {   // every card: does anything leave its safe box?  node render.cjs check
    for (const d of Object.keys(NAMES)) for (const s of FOR[d]) for (const k of KINDS[d]) { let dom = '';
      try { dom = execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', `--window-size=${SIZE[k][0]},${SIZE[k][1]}`, '--virtual-time-budget=15000', '--dump-dom', `${page}?d=${d}&s=${s}&k=${k}&check=1`], { timeout: 60000, killSignal: 'SIGKILL', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 }).toString(); } catch {}
      const m = dom.match(/data-over="([^"]*)"/); if (!m || m[1] !== 'ok') console.log(`${d}-${s}-${k}: ${m ? m[1] : 'no result'}`); }
    console.log('checked'); return; }
  fs.mkdirSync(out, { recursive: true });
  const ds = args.filter(a => NAMES[a]), only = args.filter(a => SETS.some(s => s.key === a)), kinds = args.filter(a => SIZE[a]), everything = !args.length;
  for (const d of ds.length ? ds : everything || only.length ? Object.keys(NAMES) : []) for (const s of FOR[d]) for (const k of KINDS[d]) { if (only.length && !only.includes(s)) continue; if (kinds.length && !kinds.includes(k)) continue;
    await shot(`${page}?d=${d}&s=${s}&k=${k}`, ...SIZE[k], `${out}/${d}-${NAMES[d]}-${s}-${k}.jpg`); }
  if (everything || args.includes('sheet')) await shot(page, 2000, +process.env.SHEET_H || 13200, out + '/sheet.jpg');
})();
