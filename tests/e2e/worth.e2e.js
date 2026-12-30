// #/worth, "What are you worth?": from the home page through the four parts to a receipt, and back out again.
import { expect, test } from '@playwright/test';
import { skipOpening } from './opening.js';

const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('amanah:v1') || '{}').worth ?? null);
const question = (page, id) => page.locator(`#q-${id}`);

test('a reader is appraised, reads why, changes an answer and can erase it all', async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto('/');
  await skipOpening(page);
  await page.getByRole('button', { name: 'Your worth', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'What are you worth to your Creator?' })).toBeVisible();
  // the track is chosen first
  await expect(page.getByRole('button', { name: /^Begin: \d+ quick questions/ })).toBeDisabled();
  await page.getByRole('button', { name: "I'm Muslim" }).click();
  await page.getByRole('button', { name: /^Begin: \d+ quick questions/ }).click();

  await expect(page.getByText('Part 1 of 4')).toBeVisible();
  const score = page.getByTestId('worth-score');
  await expect(score).toHaveText('1,000');
  await question(page, 'sincerity').getByRole('button', { name: /even if no one/ }).click();
  // every tap answers back: the score moves, and the reason opens under the answer
  await expect(score).toHaveText('1,100');
  await expect(question(page, 'sincerity').getByRole('button', { name: /Allah loves this/ })).toHaveAttribute('aria-expanded', 'true');
  await expect(question(page, 'sincerity').getByText(/weighed by who it was for/)).toBeVisible();
  // tapping the answer again takes it back, and the score with it
  await question(page, 'sincerity').getByRole('button', { name: /even if no one/ }).click();
  await expect(score).toHaveText('1,000');
  await question(page, 'sincerity').getByRole('button', { name: /even if no one/ }).click();
  await page.getByRole('button', { name: 'Save and continue' }).click();
  await expect(page.getByText('Part 2 of 4')).toBeVisible();
  await question(page, 'prayer').getByRole('button', { name: 'All five, on time' }).click();
  await page.getByRole('button', { name: 'Save and continue' }).click();
  await expect(page.getByText('Part 3 of 4')).toBeVisible();
  await question(page, 'quarrel').getByRole('button', { name: 'Yes, every time' }).click();
  // leaving halfway keeps what was said
  await page.reload();
  await expect(question(page, 'quarrel').getByRole('button', { name: 'Yes, every time' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Save and continue' }).click();
  await page.getByRole('button', { name: 'Calculate my worth' }).click();

  // 1,000 to start, +100, +100, −100
  await expect(page.getByRole('heading', { name: /You are worth\s*1,100/ })).toBeVisible();
  await expect(page.getByText('Not for sale')).toBeVisible();
  // the four counts open to show what is in them
  await page.getByRole('button', { name: /He hates/ }).click();
  await expect(page.getByRole('link', { name: 'Quarrelling', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Share on X' })).toHaveAttribute('href', /twitter\.com\/intent/);
  const receipt = page.getByRole('region', { name: 'Every point accounted for' });
  await receipt.getByText('Character', { exact: true }).click();
  await expect(receipt.getByText('Allah hates this')).toBeVisible();
  await receipt.getByRole('link', { name: 'Why? Quarrelling' }).click();
  await expect(page.getByRole('heading', { name: 'Quarrelling' })).toBeVisible();
  await expect(page.getByText(/most quarrelsome/)).toBeVisible();
  await expect(page.getByText(/awaiting scholar review/)).toHaveCount(0);

  await page.getByRole('button', { name: 'Change my answer' }).click();
  await question(page, 'quarrel').getByRole('button', { name: 'No, I can let it go' }).click();
  await page.getByRole('button', { name: 'Save and continue' }).click();
  await page.getByRole('button', { name: 'Calculate my worth' }).click();
  await expect(page.getByRole('heading', { name: /You are worth\s*1,200/ })).toBeVisible();

  await page.getByRole('button', { name: 'Start over' }).click();
  await page.getByRole('button', { name: 'Tap again to delete my answers' }).click();
  await expect(page.getByRole('heading', { name: 'What are you worth to your Creator?' })).toBeVisible();
  expect(await saved(page)).toBeNull();
});
