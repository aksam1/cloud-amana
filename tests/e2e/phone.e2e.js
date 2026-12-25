// What a phone gets that a wide screen does not. Each test starts from a fresh browser.
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 1280) >= 640, 'phones only');
});

const box = (locator) => locator.evaluate((el) => el.getBoundingClientRect().toJSON());

test('a page with a way back keeps it at the top while the page scrolls', async ({ page }) => {
  await page.goto('/#/privacy');
  const back = page.getByRole('button', { name: 'Back', exact: true });
  await expect(back).toBeVisible();
  await page.locator('.has-app-bar').evaluate((el) => el.scrollTo(0, 900));
  await expect(back).toBeInViewport({ ratio: 1 });
  expect((await box(back)).top).toBeLessThan(24);
});

test('each level of the two abodes has a full-size row, which opens it and takes the reader back', async ({ page }) => {
  await page.goto('/#/abodes');
  const row = page.getByRole('button', { name: 'Saqar', exact: true });
  await row.scrollIntoViewIfNeeded();
  expect((await box(row)).height).toBeGreaterThanOrEqual(44);
  await row.click();
  const card = page.getByRole('dialog', { name: /Saqar/ });
  await expect(card).toBeVisible();
  await card.getByRole('button', { name: 'Close and see both abodes' }).click();
  await expect(row).toBeFocused();
  await expect(row).toBeInViewport();
});

test("the map's eras are one row along the foot, all on screen", async ({ page }) => {
  await page.goto('/#/map');
  const eras = page.getByRole('navigation', { name: 'Eras' });
  await expect(eras).toBeVisible();
  const height = page.viewportSize().height;
  for (const era of await eras.getByRole('button').all()) {
    await expect(era).toBeInViewport({ ratio: 1 });
    expect((await box(era)).top).toBeGreaterThan(height - 90);
  }
});

test('a finger swiped across a scene moves it on and back', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'touch is driven through Chrome');
  await page.addInitScript(() => localStorage.setItem('amanah:v1', JSON.stringify({ prefs: { mode: 'muslim', auto: false, hints: { all: true } } })));
  await page.goto('/#/scene/adam?beat=1');
  const now = () => page.locator('button[aria-current="step"][aria-label^="Moment"]').getAttribute('aria-label');
  await expect(page.locator('button[aria-current="step"][aria-label="Moment 2 of 4"]')).toBeAttached({ timeout: 45_000 });
  const touch = await context.newCDPSession(page);
  const y = 200;
  const swipe = async (from, to) => {
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from, y }] });
    for (let i = 1; i <= 8; i++) await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from + ((to - from) * i) / 8, y }] });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };
  await expect(async () => {
    if ((await now()) === 'Moment 2 of 4') await swipe(320, 60);
    expect(await now()).toBe('Moment 3 of 4');
  }).toPass({ timeout: 20_000 });
  await swipe(60, 320);
  await expect.poll(now).toBe('Moment 2 of 4');
});
