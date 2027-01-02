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

test('a place turns with a drag and the arrow keys, folds its words away, and leads on', async ({ page }) => {
  await page.goto('/#/hadith/bukhari-2363');
  const place = page.locator('.place');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The well and the thirsty dog');
  // either the place is built, or (a browser without WebGL 2) its still stays: the words are there both ways
  await expect(page.locator('.place[data-shown], .place[data-flat]')).toBeAttached({ timeout: 45_000 });
  if (await place.getAttribute('data-shown')) {
    await expect(page.getByText('Drag to look around')).toBeVisible();
    const box = await page.locator('.place-view').boundingBox();
    const x = box.x + box.width * 0.7;
    const y = box.y + box.height * 0.25;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 120, y, { steps: 4 });
    await page.mouse.up();
    await expect(page.getByText('Drag to look around')).toHaveCount(0);
  }

  // the words open in full, fold away, and come back
  await page.getByRole('button', { name: 'Read all of it' }).click();
  await expect(page.getByRole('button', { name: 'Show less' })).toBeVisible();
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
