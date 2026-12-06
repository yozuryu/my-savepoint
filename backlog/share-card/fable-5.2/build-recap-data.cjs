// Real numbers for the recap cards (cards.html, S11–S13, P11–P12, W11–W12), by Analytics' rules: farms and hidden games out, idle games' playtime out,
// local days, sessions split at midnight. From the local data/ (after `npm run data:pull`).
//   node build-recap-data.cjs [YYYY-MM-DD]   → recap-data.js (window.RX)
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '../../../data/');
const J = (p, f = null) => { try { return JSON.parse(fs.readFileSync(D + p)); } catch { return f; } };
const key = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const add = (k, n) => { const d = new Date(k + 'T12:00'); d.setDate(d.getDate() + n); return key(d); };
const today = process.argv[2] || key(Date.now()), Y = +today.slice(0, 4);
const RA = 'https://media.retroachievements.org', SA = 'https://cdn.akamai.steamstatic.com/steam/apps/';

const idle = new Set(J('hub/idle-games.json', {}).games || []), hidden = new Set(J('hub/hidden-games.json', {}).games || []);
const fg = J('hub/farm-games.json', {}), notFarm = new Set(fg.notFarms || []), farms = new Set(fg.farms || []);
const sIdx = J('steam/games/index.json').achievementProgress, raArt = J('ra/art.json', { games: {} }).games;
for (const [id, g] of Object.entries(sIdx)) if (g.unlocked >= 10 && g.unlocked / Math.max(g.playtimeForever / 60, 1 / 60) > 15 && !notFarm.has('steam:' + id)) farms.add('steam:' + id);
const out = k => farms.has(k) || hidden.has(k);

const games = {}, mins = {}, perDay = {}, sessions = [];      // mins[day] total; perDay[day][game] minutes
for (const p of ['ra', 'steam']) for (let y = 2026; y <= Y; y++) { const f = J(`${p}/playtime/${y}.json`); if (!f) continue;
  for (const [id, g] of Object.entries(f.games)) games[p + ':' + id] = { p, id, name: g.name, icon: p === 'ra' ? RA + g.icon : g.icon, console: g.console };
  for (const s of f.sessions) { const k = p + ':' + s.gameId; if (out(k) || idle.has(k)) continue;
    const e = +new Date(s.end), st = Math.min(+new Date(s.start), e), span = e - st; sessions.push({ k, e });
    for (let t = st; ;) { const d = new Date(t), nx = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime(), part = nx >= e ? (span ? s.minutes * (e - t) / span : s.minutes) : s.minutes * (nx - t) / span;
      const dk = key(nx >= e ? e : t); mins[dk] = (mins[dk] || 0) + part; (perDay[dk] ??= {})[k] = (perDay[dk][k] || 0) + part; if (nx >= e) break; t = nx; } } }
const un = {}, unAll = [];
for (const p of ['ra', 'steam', 'xbox']) for (const y of Object.keys(J(p + '/history/index.json', { years: {} }).years)) for (const u of J(`${p}/history/${y}.json`).unlocks) { if (out(p + ':' + u.g)) continue; const dk = key(u.t); un[dk] = (un[dk] || 0) + 1; unAll.push({ p, dk }); }

// Art for a top game: Steam portrait cover + hero; RA the picked SteamGridDB hero / grid, else its icon (drawn pixelated)
const art = k => { const g = games[k]; if (g.p === 'steam') return { cover: SA + g.id + '/library_600x900_2x.jpg', hero: SA + g.id + '/library_hero.jpg', alt: sIdx[g.id]?.headerUrl || SA + g.id + '/header.jpg' };
  const a = raArt[g.id] || {}; return { cover: a.grid?.url || null, hero: a.hero?.url || a.grid?.url || null, icon: g.icon }; };
const range = (from, to) => { const ks = []; for (let k = from; k <= to; k = add(k, 1)) ks.push(k); return ks; };
const span = ks => { const per = {}; let m = 0, u = 0, act = 0;
  for (const k of ks) { m += mins[k] || 0; u += un[k] || 0; if (mins[k] || un[k]) act++; for (const [g, v] of Object.entries(perDay[k] || {})) per[g] = (per[g] || 0) + v; }
  const set = new Set(ks), top = Object.entries(per).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, v]) => ({ name: games[k].name, p: games[k].p, console: games[k].console, icon: games[k].icon, m: Math.round(v), art: art(k) }));
  return { from: ks[0], to: ks.at(-1), minutes: Math.round(m), unlocks: u, active: act, days: ks.length, games: Object.keys(per).length, sessions: sessions.filter(s => set.has(key(s.e))).length, top }; };
const pct = (a, b) => b ? Math.round(100 * (a - b) / b) : null;

// 30 days: rolling, today included; the 30 before for the change
const d30 = range(add(today, -29), today), p30 = span(range(add(today, -59), add(today, -30)));
const thirty = { ...span(d30), bars: d30.map(k => ({ k, m: Math.round(mins[k] || 0), u: un[k] || 0 })), dMin: pct(span(d30).minutes, p30.minutes), dUn: pct(span(d30).unlocks, p30.unlocks) };
// 3 months: calendar months, the current one included (Analytics' rule); weeks from Monday
const first = n => { const d = new Date(today + 'T12:00'); return key(new Date(d.getFullYear(), d.getMonth() - n, 1, 12)); };
const mEnd = k => { const d = new Date(k + 'T12:00'); return key(new Date(d.getFullYear(), d.getMonth() + 1, 0, 12)); };
const q = range(first(2), today), weeks = [];
for (const k of q) { const d = new Date(k + 'T12:00'), mon = add(k, -((d.getDay() + 6) % 7)); let w = weeks.at(-1); if (!w || w.k !== mon) weeks.push(w = { k: mon, m: 0, u: 0 }); w.m += mins[k] || 0; w.u += un[k] || 0; }
const quarter = { ...span(q), weeks: weeks.map(w => ({ ...w, m: Math.round(w.m) })), months: [2, 1, 0].map(n => { const f = first(n), e = mEnd(f) > today ? today : mEnd(f); return { name: new Date(f + 'T12:00').toLocaleString('en', { month: 'long' }), partial: e === today && mEnd(f) !== today, ...span(range(f, e)) }; }) };
// Year: unlocks per month, hours, finished
const pr = J('ra/profile.json'), sp = J('steam/profile.json'), xp = J('xbox/profile.json', {});
const done = [...pr.pageAwards.visibleUserAwards.filter(a => /Mastery/.test(a.awardType)).map(a => a.awardedAt), ...(sp.perfectGames || []).map(g => g.completedAt), ...(xp.perfectGames || []).map(g => g.completedAt)].filter(t => new Date(t).getFullYear() === Y).length;
const yr = range(Y + '-01-01', today), mUn = Array(12).fill(0), mMin = Array(12).fill(0);
for (const k of yr) { mUn[+k.slice(5, 7) - 1] += un[k] || 0; mMin[+k.slice(5, 7) - 1] += mins[k] || 0; }
const year = { y: Y, ...span(yr), finished: done, mUn, mMin: mMin.map(Math.round), month: +today.slice(5, 7) };
fs.writeFileSync(__dirname + '/recap-data.js', `// Built by build-data.cjs for ${today}\nwindow.RX = ${JSON.stringify({ today, thirty, quarter, year })};\n`);
const show = s => `${Math.floor(s.minutes / 60)}h ${s.minutes % 60}m · ${s.unlocks} unlocks · ${s.active} active days · ${s.sessions} sessions · ${s.top.map(t => t.name + ' ' + Math.round(t.m / 60) + 'h').join(', ')}`;
console.log('30 days ', thirty.from, '→', thirty.to, show(thirty), '| change', thirty.dMin, thirty.dUn);
console.log('3 months', quarter.from, '→', quarter.to, show(quarter)); for (const m of quarter.months) console.log('  ', m.name, show(m), JSON.stringify(m.top[0]?.art));
console.log('year    ', show(year), '| finished', year.finished, '| farms', [...farms].length);
