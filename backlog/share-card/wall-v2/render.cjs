// Wall v2 mockups: writes data.js from the repo's RA data (after `npm run data:pull`), then shoots wall.html
// with headless Chrome at each card's exact size (same approach as ../fable-5.2/render-chrome.cjs).
//   node render.cjs [a|b|c …] [sheet] [data]     needs Chrome, the network (RA badges, Oxanium) and the repo's sharp
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../../..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sharp = require(path.join(ROOT, 'node_modules/sharp'));
const GAMES = [16244, 16452, 11306], NAMES = { a: 'case', b: 'path', c: 'logbook' }, SIZE = { story: [1080, 1920], wide: [1200, 630] };
const out = __dirname + '/samples', page = 'file://' + __dirname + '/wall.html', args = process.argv.slice(2);

// The raw game files, the three games' awards and the owner's name: wall.html builds the share model from these like assets/share.js loadGame()
const read = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const awards = read('data/ra/profile.json').pageAwards.visibleUserAwards.filter(a => GAMES.includes(+a.awardData));
const games = Object.fromEntries(GAMES.map(id => [id, read(`data/ra/games/${id}.json`)]));
fs.writeFileSync(__dirname + '/data.js', '// Written by render.cjs from data/ra (real data)\nwindow.WALL = ' + JSON.stringify({ user: read('data/hub/config.json').username, awards, games }) + ';\n');
console.log('data.js');

const shot = async (url, w, h, file) => { const tmp = file + '.png';
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--window-size=${w},${h}`, '--virtual-time-budget=12000', `--screenshot=${tmp}`, url], { stdio: 'ignore' });
  await sharp(tmp).jpeg({ quality: 88 }).toFile(file); fs.unlinkSync(tmp); console.log(path.basename(file)); };
(async () => {
  if (args.length === 1 && args[0] === 'data') return;
  const ds = args.filter(a => NAMES[a]), all = !args.length;
  for (const d of all ? Object.keys(NAMES) : ds) for (const g of GAMES) for (const k of Object.keys(SIZE))
    await shot(`${page}?d=${d}&g=${g}&k=${k}`, ...SIZE[k], `${out}/${d}-${NAMES[d]}-${g}-${k}.jpg`);
  if (all || args.includes('sheet')) await shot(page, 1960, +process.env.SHEET_H || 2940, out + '/sheet.jpg');
})();
