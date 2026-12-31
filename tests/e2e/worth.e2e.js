// #/worth, "A mirror for your deeds": one question at a time, a reason with each answer, and a score to reflect on.
import { expect, test } from '@playwright/test';

const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('amanah:v1') || '{}').worth ?? null);
const question = (page, id) => page.locator(`#q-${id}`);

test('the mirror asks one question at a time, gives the reason for each answer and can erase it all', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/#/worth');
  await expect(page.getByRole('heading', { name: 'A mirror for your deeds' })).toBeVisible();
  await page.getByRole('button', { name: 'Begin', exact: true }).click();
  await expect(page.getByText('1 of 30', { exact: true })).toBeVisible();
  const score = page.getByTestId('worth-score');
  await expect(score).toHaveText('0');
  await question(page, 'truth').getByRole('button', { name: 'The truth', exact: true }).click();
  // every tap answers back: the score moves, and the reason opens under the answer
  await expect(score).toHaveText('60');
  await expect(page.getByText(/^\+60, Pleases Him/)).toBeVisible();
  // tapping the answer again takes it back, and the score with it
  await question(page, 'truth').getByRole('button', { name: 'The truth', exact: true }).click();
  await expect(score).toHaveText('0');
  await question(page, 'truth').getByRole('button', { name: 'The truth', exact: true }).click();
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page.getByText('2 of 30', { exact: true })).toBeVisible();
  // leaving halfway keeps what was said
  await page.reload();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await expect(question(page, 'truth').getByRole('button', { name: 'The truth', exact: true })).toHaveAttribute('aria-pressed', 'true');

  await page.goto('/#/worth/result');
  await expect(page.getByRole('heading', { name: /Your reflection score:\s*60/ })).toBeVisible();
  await expect(page.getByText('Not for sale')).toBeVisible();
  await expect(page.getByRole('link', { name: /Share/ })).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'A story for you' })).toBeVisible();

  await page.getByRole('button', { name: 'Start over' }).click();
  await page.getByRole('button', { name: 'Tap again to delete my answers' }).click();
  await expect(page.getByRole('heading', { name: 'A mirror for your deeds' })).toBeVisible();
  expect(await saved(page)).toBeNull();
});
