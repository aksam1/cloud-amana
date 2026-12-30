// The story of time (#/timeline): the whole story on one scroll, opened from the Journey page. Each event opens its
// first scene; the Final Messenger's events open nothing yet (chapter 19 is paused).
import { expect, test } from '@playwright/test';

test('the Journey page opens the story of time, and an event opens its first scene', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('amanah:v1', JSON.stringify({ prefs: { usage: false, mode: 'muslim', guide: 'done' } })));
  await page.goto('/#/story');
  await page.getByRole('link', { name: /^The story of time/ }).click();
  await expect(page).toHaveURL(/#\/timeline$/);
  await expect(page.getByRole('heading', { name: 'The story of time', level: 1 })).toBeVisible();
  // the five ages, each with how many events it holds
  await expect(page.getByRole('navigation', { name: 'The five ages' }).getByRole('link')).toHaveCount(5);
  await expect(page.getByRole('heading', { name: 'The Final Messenger ﷺ', level: 2 })).toBeAttached();

  // "More" opens a card's second line and "Less" folds it
  const first = page.locator('#t-earth');
  await first.getByRole('button', { name: 'More' }).click();
  await expect(first.getByText('The earth is created, and the sky is raised above it.')).toBeVisible();
  await first.getByRole('button', { name: 'Less' }).click();
  await expect(first.getByText('The earth is created, and the sky is raised above it.')).toHaveCount(0);

  // the Final Messenger's events have no scene to open yet
  await expect(page.locator('#t-mawlid').getByRole('link', { name: 'Watch the story' })).toHaveCount(0);

  await first.getByRole('link', { name: 'Watch the story' }).click();
  await expect(page).toHaveURL(/#\/scene\/heavens$/);
});
