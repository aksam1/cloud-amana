import { chromium, devices } from '@playwright/test';
import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
mkdirSync('pictures', { recursive: true });
for (const f of readdirSync('dist/assets').filter((n) => /^place-|Hundred|HadithPlace|hundred/.test(n) && /\.(js|css)$/.test(n))) console.log('SIZE', f, Math.round(gzipSync(readFileSync(`dist/assets/${f}`)).length / 1024), 'KB');
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const open = async (w, h, scale, touch = true) => {
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale, hasTouch: touch, isMobile: touch, serviceWorkers: 'block', userAgent: touch ? devices['Pixel 7'].userAgent : undefined });
  const p = await c.newPage();
  p.setDefaultTimeout(60000);
  p.on('pageerror', (e) => console.log('ERROR', String(e).slice(0, 400)));
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log('CONSOLE', m.text().slice(0, 300)));
  await p.goto('http://localhost:5211/');
  await p.evaluate(() => localStorage.setItem('amanah:v1', JSON.stringify({ seen: { heavens: true }, last: 'heavens', prefs: { usage: false, usageAsked: true, mode: 'muslim', guide: 'done', installAsked: true } })));
  return p;
};
const shot = (p, n) => p.screenshot({ path: `pictures/${n}.jpg`, type: 'jpeg', quality: 80 });
const at = async (p, hash) => {
  await p.goto(`http://localhost:5211/#/${hash}`);
  if (hash.startsWith('hadith/')) await p.locator('.place[data-shown], .place[data-flat]').waitFor({ state: 'attached', timeout: 40000 }).catch(() => console.log('NOT SHOWN', hash));
  await p.waitForTimeout(hash.startsWith('hadith/') ? 6000 : 1200);
};
const name = async (p, t) => { await p.getByRole('button', { name: t, exact: true }).click(); await p.waitForTimeout(900); };
const sharp = async (p) => p.route(/place-engine.*\.js$/, async (r) => { const res = await r.fetch(); const t = await res.text(); const n = t.replace(/Math\.min\((\w+),\.75\)/, '$1'); console.log('SIZE sharp', n !== t); await r.fulfill({ response: res, body: n }); });
const jobs = [
  async () => {
    const p = await open(412, 839, 2);
    await sharp(p);
    await at(p, 'explore'); await p.evaluate(() => (document.querySelector('.thin-scroll').scrollTop = 420)); await p.waitForTimeout(400); await shot(p, '01-explore');
    await at(p, 'hadith'); await p.waitForTimeout(2000); await shot(p, '02-list');
    for (const [i, id] of ['bukhari-528', 'bukhari-2363', 'bukhari-2493', 'bukhari-3868', 'bukhari-3535', 'bukhari-5534'].entries()) { await at(p, `hadith/${id}`); await p.waitForTimeout(3000); await shot(p, `1${i}-${id}`).catch((e) => console.log('FAILED', id, String(e).slice(0, 100))); }
  },
];
for (const j of jobs) await j().catch((e) => console.log('FAILED', String(e).slice(0, 500)));
await b.close();
