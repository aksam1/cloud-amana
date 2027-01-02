// A hundred hadith (#/hadith): from Explore to the list, into a place, through its words and on to the next one.
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('amanah:v1', JSON.stringify({ prefs: { usage: false, mode: 'muslim', guide: 'done' } })));
});

test('Explore opens the hundred hadith, and a picture opens its place', async ({ page }) => {
  await page.goto('/#/explore');
  await page.getByRole('button', { name: /^A hundred hadith/ }).click();
  await expect(page).toHaveURL(/#\/hadith$/);
  await expect(page.getByRole('heading', { name: 'A hundred hadith', level: 1 })).toBeVisible();
  await expect(page.locator('.place-tile')).toHaveCount(100);
  // the page itself never slides sideways: only the rows do
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  await page.getByRole('link', { name: 'The river at the door' }).click();
  await expect(page).toHaveURL(/#\/hadith\/bukhari-528$/);
  await expect(page.getByRole('heading', { name: 'The river at the door', level: 1 })).toBeVisible();
  await expect(page.getByText('The Prophet ﷺ said:')).toBeVisible();
  await expect(page.getByText(/^Sahih al-Bukhari 528, also Sahih Muslim 667/)).toBeVisible();
  await expect(page).toHaveTitle('The river at the door – Amanah');
});

test('a place is drawn all around the reader', async ({ page }) => {
  await page.goto('/#/hadith/bukhari-2363');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The well and the thirsty dog');
  // drawn by the processor alone in a test browser, so it is given time; the words never wait for it
  await expect(page.locator('.place-said')).toBeVisible();
  await expect(page.locator('.place[data-shown]')).toBeAttached({ timeout: 45_000 });
});

test('without 3D the still stays, and the words fold, open and lead on', async ({ page }) => {
  await page.addInitScript(() => {
    const real = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
      return kind === 'webgl2' ? null : real.call(this, kind, ...rest);
    };
  });
  await page.goto('/#/hadith/bukhari-2363');
  await page.reload(); // the script above is there from the first line of a fresh page
  await expect(page.locator('.place[data-flat]')).toBeAttached();
  await expect(page.locator('.place-still')).toBeVisible();

  // long words open in full on a phone (a wide screen has room for them), fold away, and come back
  if (page.viewportSize().width < 800) {
    await page.getByRole('button', { name: 'Read all of it' }).click();
    await expect(page.getByRole('button', { name: 'Show less' })).toBeVisible();
  }
  await page.getByRole('button', { name: 'Hide the words' }).click();
  await expect(page.locator('.place-said')).toBeHidden();
  await page.getByRole('button', { name: 'Show the words' }).click();
  await expect(page.locator('.place-said')).toBeVisible();

  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page).toHaveURL(/#\/hadith\/bukhari-79$/);
  await expect(page.getByText('3 of 100')).toBeVisible();
  await page.getByRole('button', { name: 'All the hadith' }).click();
  await expect(page).toHaveURL(/#\/hadith$/);
  await expect(page.getByRole('button', { name: 'Carry on' })).toBeVisible();
});

test('an address with no such hadith goes back to the list', async ({ page }) => {
  await page.goto('/#/hadith/bukhari-0');
  await expect(page).toHaveURL(/#\/hadith$/);
  await expect(page.getByRole('heading', { name: 'A hundred hadith', level: 1 })).toBeVisible();
});
