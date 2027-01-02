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
const jobs = [
  async () => {
    const p = await open(412, 839, 1);
    await at(p, 'explore'); await p.evaluate(() => (document.querySelector('.thin-scroll').scrollTop = 420)); await p.waitForTimeout(400); await shot(p, '01-explore');
    await at(p, 'hadith'); await shot(p, '02-list');
    await p.evaluate(() => (document.querySelector('.thin-scroll').scrollTop = 900)); await p.waitForTimeout(900); await shot(p, '03-list-down');
    await p.evaluate(() => (document.querySelector('.thin-scroll').scrollTop = 99999)); await p.waitForTimeout(900); await shot(p, '04-list-end');
    await at(p, 'hadith/bukhari-528'); await shot(p, '05-river');
    await name(p, 'Next'); await p.waitForTimeout(3000); await name(p, 'All the hadith'); await p.waitForTimeout(900); await shot(p, '05b-back-on-list'); await at(p, 'hadith/bukhari-528');
    console.log('CARD', await p.evaluate(() => { const r = document.querySelector('.place-card').getBoundingClientRect(); return [r.top, r.height, innerHeight]; }));
    await name(p, 'Hide the words'); await shot(p, '06-river-folded');
  },
  async () => {
    const p = await open(412, 839, 1);
    await at(p, 'hadith/bukhari-79'); await shot(p, '07-long');
    await name(p, 'Read all of it'); await shot(p, '08-long-open');
    for (const [i, id] of ['bukhari-5427', 'bukhari-2215', 'muslim-244'].entries()) { await at(p, `hadith/${id}`); await shot(p, `${10 + i}-${id}`); }
  },
  async () => {
    const p = await open(360, 640, 1);
    await at(p, 'hadith'); await shot(p, '20-small-list');
    await at(p, 'hadith/bukhari-2363'); await shot(p, '21-small');
    const q = await open(844, 390, 1);
    await at(q, 'hadith/bukhari-2215'); await shot(q, '22-sideways');
    const d = await open(1366, 800, 1, false);
    await at(d, 'hadith'); await shot(d, '23-desk-list');
    await at(d, 'hadith/bukhari-3535'); await shot(d, '24-desk');
  },
];
for (const j of jobs) await j().catch((e) => console.log('FAILED', String(e).slice(0, 500)));
await b.close();
