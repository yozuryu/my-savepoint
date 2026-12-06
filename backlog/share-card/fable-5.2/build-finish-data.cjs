// Real numbers for the finish cards (cards.html, S14–S15, P13–P15, W13–W15): beaten, mastered and perfect games as the Completions page knows them.
//   node build-finish-data.cjs   → finish-data.js (window.NX), from the local data/ (after `npm run data:pull`)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../../../'), D = ROOT + 'data/';
const J = p => JSON.parse(fs.readFileSync(D + p));
const { beatenBy } = require(ROOT + 'scripts/lib/win-conditions');
const SA = 'https://cdn.akamai.steamstatic.com/steam/apps/', SI = 'https://shared.akamai.steamstatic.com/community_assets/images/apps/', RA = 'https://media.retroachievements.org';
const days = (a, b) => Math.max(1, Math.round((new Date(b) - new Date(a)) / 864e5));
const utc = s => new Date(s.includes('T') ? s : s.replace(' ', 'T') + 'Z');

// Steam: beaten = its win condition (the unlock that met it); perfect = every achievement (the last unlock closed it)
function steam(id) {
  const g = J(`steam/games/${id}.json`), got = g.achievements.filter(a => a.unlocked && a.unlockedAt).sort((a, b) => new Date(a.unlockedAt) - new Date(b.unlockedAt));
  const perfect = got.length === g.achievements.length, win = beatenBy(J('steam/win-conditions.json')[id], g.achievements);
  const pick = a => ({ n: a.displayName, d: a.description || '', img: SI + id + '/' + a.iconUrl, r: Math.round(a.globalPct * 10) / 10, t: +new Date(a.unlockedAt) });
  const end = perfect ? got.at(-1) : win, rare = got.slice().sort((a, b) => a.globalPct - b.globalPct)[0];
  return { p: 'steam', plat: 'Steam', title: g.gameName, state: perfect ? 'perfect' : 'beaten', unlocked: got.length, total: g.achievements.length, minutes: g.playtimeForever,
    t: +new Date(end.unlockedAt), days: days(got[0].unlockedAt, end.unlockedAt), end: pick(end), rare: pick(rare), beatenAt: win ? +new Date(win.unlockedAt) : null,
    art: { hero: SA + id + '/library_hero.jpg', cover: SA + id + '/library_600x900_2x.jpg' } };
}
// RA: beaten = the Game Beaten award (its unlock: the win_condition achievement); mastered = the Mastery award (the last unlock)
function ra(id, shot) {
  const g = J(`ra/games/${id}.json`), all = Object.values(g.achievements), when = a => a.dateEarnedHardcore || a.dateEarned;
  const got = all.filter(when).sort((a, b) => utc(when(a)) - utc(when(b))), mastered = got.length === all.length;
  const pick = a => ({ n: a.title, d: a.description || '', img: `${RA}/Badge/${a.badgeName}.png`, px: true, r: Math.round(1000 * a.numAwarded / g.numDistinctPlayersCasual) / 10, t: +utc(when(a)), pts: a.points });
  const win = got.find(a => a.type === 'win_condition'), end = mastered ? got.at(-1) : win, a = J('ra/art.json').games[id] || {};
  return { p: 'ra', plat: g.consoleName, title: g.title, state: mastered ? 'mastered' : 'beaten', hc: got.every(x => x.dateEarnedHardcore), unlocked: got.length, total: all.length,
    minutes: Math.round((g.userTotalPlaytime || 0) / 60), points: got.reduce((s, x) => s + x.points, 0), t: +utc(when(end)), days: days(utc(when(got[0])), utc(when(end))),
    end: pick(end), rare: pick(got.slice().sort((x, y) => x.numAwarded - y.numAwarded)[0]), beatenAt: win ? +utc(when(win)) : null,
    art: { hero: a.hero?.url || a.grid?.url || shot, cover: null, icon: RA + g.imageIcon, px: !(a.hero || a.grid) } };
}
const out = { vesperia: steam(738540), clair: steam(1903340), so2: steam(2238900), d7: ra(16452, '../overlay/img/ra-shot-16452.png') };
fs.writeFileSync(__dirname + '/finish-data.js', `// Built by build-data.cjs\nwindow.NX = ${JSON.stringify(out)};\n`);
for (const [k, g] of Object.entries(out)) console.log(k, g.state, g.title, `${g.unlocked}/${g.total}`, Math.round(g.minutes / 60) + 'h', new Date(g.t).toISOString().slice(0, 10), g.days + 'd', '| end:', g.end.n, g.end.r + '%', '| rare:', g.rare.n, g.rare.r + '%', '|', JSON.stringify(g.art).slice(0, 130));
