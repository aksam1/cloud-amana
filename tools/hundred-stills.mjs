// Takes the still of each hadith place (src/assets/hundred/<group>-<scene>.webp) from the place itself.
//   node tools/hundred-stills.mjs            every place
//   node tools/hundred-stills.mjs water sky-moon   a group, or one place (<group>-<scene>)
// The picture is the one a reader sees first: the place's own opening view, a few seconds in (`still` on a place names
// another moment). CHROME_PATH uses an installed Chrome; otherwise Playwright's own.
import http from 'node:http';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';

const root = process.cwd();
const out = join(root, 'src/assets/hundred');
const list = JSON.parse(readFileSync(join(root, 'src/data/hundred.json'), 'utf8')).hadith;
const only = process.argv.slice(2);
const want = list.filter((h) => !only.length || only.includes(h.theme) || only.includes(`${h.theme}-${h.scene}`));
const TYPES = { '.js': 'text/javascript', '.json': 'application/json', '.html': 'text/html' };
const PAGE = `<!doctype html><meta charset="utf-8"><style>body{margin:0}canvas{display:block;width:960px;height:1200px}</style><canvas id="c"></canvas><canvas id="s" width="480" height="600"></canvas>
<script type="module">
import { createViewer, Place } from '/src/hundred/engine.js';
const v = createViewer(document.getElementById('c'), { dpr: 1, keep: true, calm: false });
window.take = async (group, name) => {
  const file = await import('/src/hundred/scenes/' + group + '.js');
  const place = new Place(7);
  file.default[name](place);
  v.open(place);
  v.draw(place.still ?? (place.from ?? 0) + 3, place.view.yaw, place.view.pitch);
  const s = document.getElementById('s');
  const c = s.getContext('2d');
  c.imageSmoothingQuality = 'high';
  c.drawImage(document.getElementById('c'), 0, 0, 480, 600);
  return s.toDataURL('image/webp', 0.74);
};
window.ready = true;
</script>`;

const server = http
  .createServer((req, res) => {
    const path = decodeURIComponent(req.url.split('?')[0]);
    try {
      const body = path === '/' ? PAGE : readFileSync(join(root, path));
      res.writeHead(200, { 'content-type': path === '/' ? TYPES['.html'] : TYPES[extname(path)] || 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end();
    }
  })
  .listen(0);

const { chromium } = await import(process.env.PLAYWRIGHT || '@playwright/test');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1000, height: 1900 } });
page.on('pageerror', (e) => console.error(e.message.slice(0, 400)));
await page.goto(`http://localhost:${server.address().port}/`);
await page.waitForFunction('window.ready');
mkdirSync(out, { recursive: true });
let bytes = 0;
for (const h of want) {
  const url = await page.evaluate(([g, n]) => window.take(g, n), [h.theme, h.scene]);
  const data = Buffer.from(url.split(',')[1], 'base64');
  bytes += data.length;
  writeFileSync(join(out, `${h.theme}-${h.scene}.webp`), data);
}
console.log(`${want.length} stills, ${Math.round(bytes / 1024)} KB`);
await browser.close();
server.close();
