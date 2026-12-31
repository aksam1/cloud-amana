// After a release, a tab opened before it asks for page files the server no longer has. The app reloads by itself,
// once, and opens the page from the new version, so the reader never meets "This part could not be opened".
import { expect, test } from '@playwright/test';

test('a page whose file has gone since a release opens by itself after one quiet reload', async ({ page }) => {
  let refused = 0;
  // the About page's file is missing the first time it is asked for, as an old version's file would be
  await page.route(/\/src\/components\/About\.jsx/, (route) => {
    if (refused === 0) {
      refused += 1;
      return route.abort();
    }
    return route.continue();
  });
  await page.goto('/#/about');
  await expect(page.getByRole('heading', { name: 'About Amanah' })).toBeVisible();
  expect(refused).toBe(1);
  await expect(page.getByText('This part could not be opened')).toHaveCount(0);
});

test('a page file that stays missing shows the calm page, with no reload loop', async ({ page }) => {
  let asked = 0;
  await page.route(/\/src\/components\/About\.jsx/, (route) => {
    asked += 1;
    return route.abort();
  });
  await page.goto('/#/about');
  await expect(page.getByText('This part could not be opened')).toBeVisible();
  await page.waitForTimeout(1500);
  // asked once, reloaded once, asked again, and then left alone
  expect(asked).toBe(2);
});
