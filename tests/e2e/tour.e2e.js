// #/tour, "What's new": the four new pieces in order, and the way on from one to the next.
import { expect, test } from '@playwright/test';

test("the tour lists the four pieces and leads from one to the next", async ({ page }) => {
  await page.goto('/#/tour');
  await expect(page.getByRole('heading', { name: /^What.s new$/ })).toBeVisible();
  const cards = page.locator('.tour-card');
  await expect(cards).toHaveCount(4);
  await expect(cards.nth(0)).toContainText('The story of time');
  await expect(cards.nth(3)).toContainText('A mirror for your deeds');
  await page.getByRole('button', { name: 'Start with the story of time' }).click();
  await expect(page).toHaveURL(/#\/timeline/);
  await expect(page.getByRole('button', { name: 'Next: The two abodes' })).toBeAttached();
  await page.getByRole('button', { name: 'Next: The two abodes' }).click();
  await expect(page).toHaveURL(/#\/abodes/);
  await expect(page.getByRole('button', { name: 'Next: The pyramid, redrawn' })).toBeAttached();
});
