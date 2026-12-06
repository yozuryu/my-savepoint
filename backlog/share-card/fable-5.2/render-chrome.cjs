// Renders cards.html with headless Chrome alone, for when Playwright isn't installed (render.cjs is the full renderer):
// the sheet and the story / post / wide cards. Overlays need a transparent background: use render.cjs for those.
//   node render-chrome.cjs [id … | sheet]      needs Chrome, the network (art, fonts) and the repo's sharp for JPEG
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sharp = require(path.join(__dirname, '../../../node_modules/sharp'));
const out = __dirname + '/samples', page = 'file://' + __dirname + '/cards.html', only = process.argv.slice(2);
const SIZE = { s: [1080, 1920], p: [1080, 1350], w: [1200, 630] };
const src = fs.readFileSync(__dirname + '/cards.html', 'utf8');
const NAMES = Object.fromEntries([...src.matchAll(/^\s+([spw]\d+): \{ name: '([^']+)'/gm)].map(m => [m[1], m[2].toLowerCase().replace(/\s+/g, '-')]));
const shot = async (url, w, h, file) => { const tmp = file + '.png';
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--window-size=${w},${h}`, '--virtual-time-budget=12000', `--screenshot=${tmp}`, url], { stdio: 'ignore' });
  await sharp(tmp).jpeg({ quality: 86 }).toFile(file); fs.unlinkSync(tmp); console.log(path.basename(file)); };
(async () => {
  for (const id of only.filter(a => a !== 'sheet')) { if (!NAMES[id]) { console.log('unknown or overlay:', id); continue; } await shot(page + '?d=' + id, ...SIZE[id[0]], `${out}/${id}-${NAMES[id]}.jpg`); }
  if (!only.length || only.includes('sheet')) await shot(page, 1736, +process.env.SHEET_H || 5200, out + '/sheet.jpg'); })();
