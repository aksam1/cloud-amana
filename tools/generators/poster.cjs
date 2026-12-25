// Captures the home page's pictures from the scenes themselves, at screen resolution.
// With `npm run dev` running: node tools/generators/poster.cjs <outDir> <width> <height> <scale> <scene:beat> ...
// Saves lossless PNGs of the stage canvas only (no captions), width*scale by height*scale pixels.
const { chromium } = (() => { try { return require('playwright'); } catch { return require('@playwright/test'); } })();
const fs = require('fs');
const [out, w, h, scale, ...items] = process.argv.slice(2);
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  });
  const page = await browser.newPage({ viewport: { width: Number(w), height: Number(h) }, deviceScaleFactor: Number(scale) });
  // the full-quality stage, even on a small build machine (GLStage goes "lite" with four cores or fewer)
  await page.addInitScript(() => Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 8 }));
  for (const item of items) {
    const [id, beat] = item.split(':');
    const started = Date.now();
    await page.goto('about:blank');
    await page.goto(`http://localhost:5210/#/scene/${id}?beat=${beat}&still`);
    await page.waitForFunction(() => [...document.querySelectorAll('img')].some((i) => i.src.startsWith('data:image/jpeg')), null, { timeout: 300000 });
    await page.waitForTimeout(Number(process.env.WAIT || 13000));
    const data = await page.evaluate(() => [...document.querySelectorAll('canvas')].sort((a, b) => b.width - a.width)[0].toDataURL('image/png'));
    fs.writeFileSync(`${out}/${id}-${beat}.png`, Buffer.from(data.split(',')[1], 'base64'));
    console.log(item, `${Math.round((Date.now() - started) / 1000)}s`);
  }
  await browser.close();
})();
