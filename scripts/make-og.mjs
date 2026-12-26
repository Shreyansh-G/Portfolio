/**
 * Generates public/og-image.jpg (1200x630), the picture shown when the site is
 * shared on LinkedIn, WhatsApp and the rest.
 *
 * The card is the hero: same painting, same figure, same fonts. It is laid out
 * as a small web page and photographed with an installed Chrome or Edge, because
 * sharp cannot load the site's fonts by itself. Saved as JPEG to stay well under
 * the ~300 KB beyond which WhatsApp tends to skip the preview.
 *
 * Re-run with `npm run og` after changing the name, tagline or palette. If no
 * browser is found, point CHROME_PATH at one.
 */
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const W = 1200, H = 630, OUT = 'public/og-image.jpg';

const browser = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!browser) throw new Error('No Chrome or Edge found. Set CHROME_PATH to a browser.');

const file = (p) => pathToFileURL(resolve(p)).href;
const serif = 'node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400';
const layers = JSON.parse(readFileSync('src/data/hero-layers.json', 'utf8')).fixed;

const html = `<!doctype html><meta charset="utf-8"><style>
  @font-face { font-family: Display; src: url(${file(`${serif}-normal.woff2`)}); }
  @font-face { font-family: Display; font-style: italic; src: url(${file(`${serif}-italic.woff2`)}); }
  @font-face { font-family: Sans; font-weight: 100 900; src: url(${file('node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2')}); }
  * { margin: 0; box-sizing: border-box; }
  body { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; background: #140E18; color: #FFF6E6; font: 25px/1.4 Sans; }
  .art { position: absolute; left: 0; top: 0; width: 1245px; height: ${H}px; }
  .art img { position: absolute; }
  .art .base { width: 100%; height: 100%; }
  .fig { position: absolute; right: 74px; bottom: -14px; height: 560px; }
  .wash { position: absolute; inset: 0; background:
    linear-gradient(90deg, rgba(20,14,24,.9) 0%, rgba(20,14,24,.74) 36%, rgba(20,14,24,.3) 60%, rgba(20,14,24,0) 76%),
    linear-gradient(0deg, rgba(20,14,24,.85) 0%, rgba(20,14,24,0) 30%); }
  .copy { position: absolute; inset: 46px 64px 44px; display: flex; flex-direction: column; text-shadow: 0 2px 18px rgba(20,14,24,.8); }
  .tag { color: #FFB865; font-size: 26px; }
  h1 { font: 400 168px/.84 Display; letter-spacing: -.03em; margin-top: 18px; }
  h1 em { display: block; margin-left: 84px; color: #FF6C99; }
  .find { font: 400 55px/1.08 Display; margin-top: 34px; }
  .find em { color: #FFB865; }
  .foot { margin-top: auto; }
  .foot small { font-size: 15px; opacity: .75; margin-left: 28px; }
</style>
<div class="art">
  <img class="base" src="${file('public/hero/base.webp')}">
  ${layers.map((l) => `<img src="${file(`public/hero/l${l.id}.webp`)}" style="left:${l.left}%;top:${l.top}%;width:${l.width}%">`).join('')}
</div>
<div class="wash"></div>
<img class="fig" src="${file('public/hero/fig-left.webp')}">
<div class="copy">
  <p class="tag">SDE · AI/ML Engineer · Researcher · ECE @ NIT Patna</p>
  <h1>Shreyansh <em>Gupta</em></h1>
  <p class="find">I find <em>laundering rings</em><br>in 5 million transactions</p>
  <p class="foot"><span>Graduating July 2027 · Patna, India</span><small>Art: Alexander Plaks, CC BY 4.0</small></p>
</div>`;

const dir = mkdtempSync(join(tmpdir(), 'og-'));
try {
  writeFileSync(join(dir, 'card.html'), html);
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--no-first-run',
    '--force-color-profile=srgb', '--virtual-time-budget=4000', `--user-data-dir=${join(dir, 'profile')}`,
    `--window-size=${W},${H}`, `--screenshot=${join(dir, 'card.png')}`, pathToFileURL(join(dir, 'card.html')).href,
  ], { stdio: 'ignore', timeout: 60000 });
  await sharp(join(dir, 'card.png')).resize(W, H, { fit: 'cover', position: 'top' }).jpeg({ quality: 84, mozjpeg: true }).toFile(OUT);
} finally {
  rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}
console.log(`${OUT} written, ${(statSync(OUT).size / 1024).toFixed(0)} KB, ${W}x${H}`);
