// The two views are two paths: an exploring reader meets three basics first and is asked quizzes as Muslims tell
// the stories; a Muslim goes straight to the story. Nothing of either is asked of the other.
import { expect, test } from '@playwright/test';
import { skipOpening } from './opening.js';

/** A reader who has chosen a view and been shown how Amanah works, with nothing watched yet. */
async function arrive(page, mode, extra = {}) {
  await page.goto('/');
  await page.evaluate(([m, more]) => localStorage.setItem('amanah:v1', JSON.stringify({ prefs: { mode: m, guide: 'done' }, ...more })), [mode, extra]);
  await page.reload();
}

test('an exploring reader is taken through three basics before the first story', async ({ page }) => {
  await arrive(page, 'curious');
  await skipOpening(page);
  await expect(page.getByText('The prophets Muslims follow, told in light.')).toBeVisible();
  await page.getByRole('button', { name: 'Start with the basics' }).click();
  await expect(page.getByRole('heading', { name: 'Three things Muslims believe' })).toBeVisible();
  for (const name of ['There is one God', 'He sent messengers', 'The Quran is His word']) await page.getByRole('button', { name }).click();
  await expect(page.getByRole('link', { name: /Quran 12:111/ })).toBeVisible();
  await page.getByRole('button', { name: 'On to the first story' }).click();
  await expect(page).toHaveURL(/#\/scene\/heavens/);
});

test('a Muslim goes straight to the story', async ({ page }) => {
  await arrive(page, 'muslim');
  await skipOpening(page);
  await expect(page.getByText('The stories of your prophets, told in light.')).toBeVisible();
  await expect(page.getByRole('button', { name: /basics/i })).toHaveCount(0);
  await page.getByRole('button', { name: 'Watch the story' }).click();
  await expect(page).toHaveURL(/#\/scene\/heavens/);
});

test('the lesson quiz is framed for the reader who is asked', async ({ page }) => {
  await arrive(page, 'curious', { found: { basics: true } });
  await page.goto('/#/lesson/1/0');
  await expect(page.getByRole('heading', { name: 'As Muslims tell it' })).toBeVisible();
  await page.getByRole('button', { name: 'Exploring view. Switch to Muslim view' }).click();
  await expect(page.getByRole('heading', { name: 'Remember' })).toBeVisible();
});

test('the worth count speaks to each reader in their own terms', async ({ page }) => {
  await arrive(page, 'curious');
  await page.goto('/#/worth');
  await expect(page.getByRole('heading', { name: 'What does the Quran value in a person?' })).toBeVisible();
  await page.getByRole('button', { name: /^Begin: \d+ quick questions/ }).click();
  await page.locator('#q-sincerity').getByRole('button', { name: /even if no one/ }).click();
  await expect(page.locator('#q-sincerity').getByRole('button', { name: /Islam says: God loves this/ })).toBeVisible();
  await page.goto('/#/worth/result');
  await expect(page.getByRole('heading', { name: /By Islam’s measure\s*1,100/ })).toBeVisible();
  await page.goto('/#/worth');
  await page.getByRole('button', { name: "I'm Muslim" }).click();
  await expect(page.getByRole('heading', { name: 'What are you worth to your Creator?' })).toBeVisible();
});

test('a Muslim who has finished a lesson finds its one action on the home page', async ({ page }) => {
  await arrive(page, 'muslim', { learned: { '1:0': true } });
  const open = page.getByRole('button', { name: 'This week: one thing to do' });
  await open.click();
  await expect(page.getByRole('link', { name: /Quran \d+:\d+/ })).toBeVisible();
});
