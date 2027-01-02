// #/worth, "Weigh your deeds": the home page's own question. Ten quick ones, a basic score, then the other twenty for
// whoever wants more, each with its reason and its source.
import { expect, test } from '@playwright/test';

const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('amanah:v1') || '{}').worth ?? null);
const question = (page, id) => page.locator(`#q-${id}`);
const button = (page, name) => page.getByRole('button', { name, exact: true });
/** The quick ten in order, each with its first answer. */
const TEN = [
  ['truth', 'The truth'],
  ['anger', 'I hold it in and forgive'],
  ['parents', 'I am good to them'],
  ['helping', 'I step in'],
  ['giving', 'Yes, in easy times and hard'],
  ['gratitude', 'Usually'],
  ['sincerity', 'For Allah, even if no one ever knows'],
  ['prayer', 'All five, on time'],
  ['quran', 'I am learning it or teaching it'],
  ['return', 'I turn back to Allah quickly'],
];

test('from the home page: ten quick taps, a basic score, and on to the other twenty without answering twice', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/');
  await button(page, 'Start').click();
  for (const [i, [id, answer]] of TEN.entries()) {
    await expect(page.getByText(`${i + 1} of 10`, { exact: true })).toBeVisible();
    // one tap: the next question comes by itself
    await question(page, id).getByRole('button', { name: answer, exact: true }).click();
  }
  await expect(page).toHaveURL(/#\/worth\/result$/);
  await expect(page.getByText('From ten quick questions')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Your basic score:\s*840/ })).toBeVisible();
  await expect(page.getByText('A small look, not the whole picture.')).toBeVisible();
  await expect(page.getByText(/rank with Allah/)).toBeVisible();
  await expect(page.getByText(/Only Allah knows the state of anyone's heart/i)).toBeVisible();

  // whoever wants more carries on from where they are, now with the reason and the verse under each answer
  await button(page, 'Carry on: 20 more').click();
  await expect(page.getByText('11 of 30', { exact: true })).toBeVisible();
  const score = page.getByTestId('worth-score');
  await expect(score).toHaveText('840');
  const keep = question(page, 'promises').getByRole('button', { name: 'I keep it, even when it is hard', exact: true });
  await keep.click();
  await expect(score).toHaveText('940');
  await expect(page.getByText(/^\+100, Allah loves this/)).toBeVisible();
  await expect(page.getByText(/^Quran 8:58|^Quran 3:76/).first()).toBeVisible();
  // tapping the answer again takes it back, and the score with it
  await keep.click();
  await expect(score).toHaveText('840');
  await keep.click();
  await button(page, 'Next').click();
  await expect(page.getByText('12 of 30', { exact: true })).toBeVisible();

  // leaving halfway keeps what was said, and the home page leads back to it
  await page.reload();
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Home', exact: true }).click();
  await button(page, 'See your score').click();
  await expect(page.getByText('So far: 11 of 30 answered')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Your reflection score:\s*940/ })).toBeVisible();
  await expect(button(page, 'Carry on: 19 more')).toBeVisible();
});

test('the score leads on to the stories, never to Paradise or the Fire, and every answer shows why and can be changed or erased', async ({ page }) => {
  await page.goto('/#/worth/quiz/1');
  await question(page, 'truth').getByRole('button', { name: 'The truth', exact: true }).click();
  await expect(page.getByText('2 of 10', { exact: true })).toBeVisible();
  // leaving partway: the home page's button picks up at the question without an answer
  await page.goto('/#/');
  await button(page, 'Carry on: 1 of 10').click();
  await expect(question(page, 'anger')).toBeVisible();

  await page.goto('/#/worth/result');
  await expect(page.getByText('From 1 of the 10 quick questions')).toBeVisible();
  await expect(page.getByRole('link', { name: /Share/ })).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'A story for you' })).toBeVisible();
  const on = page.getByRole('region', { name: 'Where to next' });
  for (const to of ['stories', 'timeline', 'pyramid', 'pyramid/progress']) await expect(on.locator(`a[href="#/${to}"]`)).toBeVisible();
  // nothing links a score to either abode
  await expect(page.locator('a[href*="abodes"]')).toHaveCount(0);

  // each answer: why it counts what it counts, its sources, and a way to change it that comes straight back
  await button(page, 'See each answer, and why').click();
  await page.getByRole('link', { name: /^Honesty/ }).click();
  await expect(page.getByRole('region', { name: 'The sources' })).toContainText('Quran 9:119');
  await button(page, 'Change my answer').click();
  await question(page, 'truth').getByRole('button', { name: 'I bend it sometimes', exact: true }).click();
  await expect(page).toHaveURL(/#\/worth\/result$/);
  await expect(page.getByRole('heading', { name: /Your basic score:\s*0/ })).toBeVisible();

  // the score is kept on Progress, whose tab is there from now on
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Progress' }).click();
  await button(page, 'See it, or change an answer').click();
  await button(page, 'Start over').click();
  await button(page, 'Tap again to delete my answers').click();
  await expect(button(page, 'Start')).toBeVisible();
  expect(await saved(page)).toBeNull();
});

test('the old address leads to the home page, or to the score once there is one', async ({ page }) => {
  await page.goto('/#/worth');
  await expect(page.getByRole('heading', { name: 'Weigh your deeds' })).toBeVisible();
  await page.goto('/#/worth/quiz/15');
  await question(page, 'mocking').getByRole('button', { name: 'No', exact: true }).click();
  await page.goto('/#/worth');
  await expect(page).toHaveURL(/#\/worth\/result$/);
});

test('an answer names its source once, and lists only the other sources under it', async ({ page }) => {
  await page.goto('/#/worth/quiz/25');
  await question(page, 'love').getByRole('button', { name: 'Yes, and I show it', exact: true }).click();
  // one source: its own caption names it, and no second line repeats the name
  await expect(page.getByText('Sahih Muslim 2567', { exact: true })).toHaveCount(1);
  await expect(page.getByText(/^Also:/)).toHaveCount(0);

  await page.goto('/#/worth/quiz/14');
  await question(page, 'tongue').getByRole('button', { name: 'Something good, or nothing', exact: true }).click();
  // three sources: the one shown, and the others on the "Also" line, each named once
  const also = page.getByText(/^Also:/);
  await expect(also).toHaveCount(1);
  await expect(also).not.toContainText('Quran 49:12');
});

test('an answer the site does not score shows no number, and the score page says so', async ({ page }) => {
  await page.goto('/#/worth/quiz/8');
  await question(page, 'prayer').getByRole('button', { name: 'All five, some late', exact: true }).click();
  await expect(page.getByTestId('worth-pop')).toHaveCount(0);
  await expect(page.getByRole('status')).toHaveText('Not scored');
  await expect(page.getByText('9 of 10', { exact: true })).toBeVisible();
  await expect(page.getByTestId('worth-score')).toHaveText('0');
  await page.goto('/#/worth/result');
  await button(page, 'See each answer, and why').click();
  await expect(page.getByRole('link', { name: /^Prayer on time/ })).toContainText('not scored');
});
