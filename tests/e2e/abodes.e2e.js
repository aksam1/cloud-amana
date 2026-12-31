// The Two Abodes page (#/abodes): the journeys a reader takes through it. Each test starts from a fresh browser.
import { expect, test } from '@playwright/test';

const level = (page, id) => page.locator(`[data-level="${id}"]`);

test('the first screen is the diagram: the Throne, the names of Paradise, the ground between, the gates and the names of the Fire', async ({ page }) => {
  await page.goto('/#/abodes');
  await expect(page.getByRole('heading', { name: 'The two abodes' })).toBeVisible();
  await expect(page.locator('[data-level]')).toHaveCount(18);
  await expect(level(page, 'throne')).toBeInViewport();
  await expect(level(page, 'depths')).toBeInViewport();
  await expect(page.getByText(/cannot be pictured/).first()).toBeVisible();
  await expect(page.getByText(/Only God knows where anyone will be/)).toBeAttached();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize().width);
});

test('a name on the diagram takes the reader down to it, with what leads there, what the Quran says and the way back', async ({ page }) => {
  await page.goto('/#/abodes');
  await level(page, 'hawiyah').click();
  const lv = page.locator('#ab-hawiyah');
  await expect(lv.getByRole('heading', { name: 'Al-Hawiyah' })).toBeInViewport();
  await expect(lv.getByText('What leads there')).toBeVisible();
  await expect(lv.getByText('What the Quran says of it')).toBeVisible();
  await expect(lv.getByText('The way back')).toBeVisible();

  // its sources open in Arabic and English, and fold again
  await lv.getByRole('button', { name: /^Read the \d+ sources$/ }).click();
  await expect(lv.locator('[lang="ar"]').first()).toBeVisible();
  await lv.getByRole('button', { name: 'Fold the sources' }).click();
  await expect(lv.locator('[lang="ar"]')).toHaveCount(0);

  // the lowest depths have their own way back
  const low = page.locator('#ab-depths');
  await low.getByRole('button', { name: /^Read the \d+ sources$/ }).click();
  await expect(low.getByText('Quran 4:146, An-Nisaa')).toBeVisible();
});

test('Begin the descent starts at the Throne, and the descent ends on the way back', async ({ page }) => {
  await page.goto('/#/abodes');
  await page.getByRole('button', { name: 'Begin the descent' }).click();
  await expect(page.locator('#ab-throne').getByRole('heading', { name: 'The Throne, which God created' })).toBeInViewport();
  const throne = page.locator('#ab-throne');
  await throne.getByRole('button', { name: /^Read the/ }).click();
  await expect(throne.getByText('Sahih al-Bukhari 7423')).toBeVisible();

  await page.goto('/#/abodes?at=between');
  await expect(page.locator('#ab-between').getByRole('heading', { name: 'Between the two' })).toBeInViewport();
  for (const h of ['The bridge', 'The wall with a door', 'The heights']) await expect(page.getByRole('heading', { name: h })).toBeAttached();
  await expect(page.locator('#ab-end').getByRole('button', { name: 'Back to the diagram' })).toBeAttached();
});

test('the Muslim view names Allah; the other view says God', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('amanah:v1', JSON.stringify({ prefs: { mode: 'muslim' } })));
  await page.goto('/#/abodes?at=throne');
  await expect(page.getByText(/Only Allah knows where anyone will be/)).toBeAttached();
  await expect(page.locator('#ab-throne').getByRole('heading', { name: 'The Throne, which Allah created' })).toBeVisible();
});

test('the end of the chronicle, the map\'s last stop and the About page all lead to the two abodes', async ({ page }) => {
  await page.goto('/#/end');
  await page.getByRole('button', { name: 'The two abodes' }).click();
  await expect(page).toHaveURL(/#\/abodes$/);

  await page.goto('/#/map');
  await page.locator('g[aria-label^="The Day of Judgment"]').dispatchEvent('click');
  const stop = page.getByRole('complementary', { name: 'The Day of Judgment' });
  await stop.getByRole('button', { name: 'The two abodes' }).click();
  await expect(page).toHaveURL(/#\/abodes$/);

  await page.goto('/#/about');
  await expect(page.getByRole('heading', { name: 'About Amanah' })).toBeVisible();
  await page.locator('summary', { hasText: 'The two abodes' }).click();
  await page.getByRole('link', { name: 'Open the two abodes' }).click();
  await expect(page).toHaveURL(/#\/abodes$/);
  await expect(page.getByRole('heading', { name: 'The two abodes' })).toBeVisible();
});

test('the two abodes lead on: the Day of Judgment and back, the Last Day lesson, and the map\'s last stop', async ({ page }) => {
  test.setTimeout(90000);
  // its door is in Explore (the home page keeps one main button); a newcomer finds it under "Still ahead"
  await page.goto('/#/explore');
  await page.getByRole('button', { name: 'Open the two abodes now' }).click();
  await expect(page).toHaveURL(/#\/abodes$/);

  await page.getByRole('button', { name: 'Watch the Day of Judgment' }).click();
  await expect(page).toHaveURL(/#\/scene\/earth\?back=%2Fabodes&until=sovereign$/);

  // the story's last moment offers the way back to the page it was opened from
  await page.goto('/#/scene/sovereign?back=%2Fabodes&until=sovereign&beat=2');
  const back = page.getByRole('button', { name: 'Back to the two abodes', exact: true }); // the story's end, not the top bar's way out
  await expect(back).toBeVisible({ timeout: 45000 });
  await back.click();
  await expect(page).toHaveURL(/#\/abodes$/);

  await page.getByRole('button', { name: 'Belief in the Last Day' }).click();
  await expect(page).toHaveURL(/#\/unit\/lastday/);

  await page.goto('/#/abodes');
  await page.getByRole('button', { name: 'The map', exact: true }).click();
  await expect(page).toHaveURL(/#\/map\?at=judgment$/);
  await expect(page.getByRole('complementary', { name: 'The Day of Judgment' })).toBeVisible();
});

test.describe('with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('every part of the descent is there at once, with no fade', async ({ page }) => {
    await page.goto('/#/abodes?at=saqar');
    await expect(page.locator('#ab-saqar')).toHaveCSS('opacity', '1');
  });
});
