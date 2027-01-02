// The journeys a real person takes, start to finish. Each test starts from a fresh browser (no saved data).
import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

async function reflect(page, pick = 2, view = /I'm Muslim/) {
  await page.goto('/#/pyramid/placement'); // the reflection is an offer now (story first), reached from the pyramid or after the first story
  await page.getByRole('button', { name: view }).click();
  await page.getByRole('button', { name: 'Begin', exact: true }).click();
  // answer every question; the flow moves on by itself after each answer. Each answer waits for its own question
  // to be on screen ("Question 3 of 15"), so a busy machine never clicks a question that is still sliding away.
  const total = Number((await page.getByText(/^Question 1 of \d+$/).textContent()).match(/of (\d+)/)[1]);
  for (let q = 1; q <= total; q++) {
    await expect(page.getByText(`Question ${q} of ${total}`, { exact: true })).toBeVisible();
    const options = page.getByRole('radiogroup').getByRole('radio');
    const n = await options.count();
    await options.nth(Math.min(pick, n - 1)).click();
  }
  await expect(page).toHaveURL(/#\/pyramid\/result$/);
}

test('the first screen has one thing to do, and the rest of the site waits under it', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Weigh your deeds', level: 1 })).toBeInViewport();
  await expect(page.getByText('A one-minute look at where you stand with Allah.')).toBeInViewport();
  const start = page.getByRole('button', { name: 'Start', exact: true });
  await expect(start).toBeInViewport({ ratio: 1 });
  // the line that stays: whose knowledge this is, on the same screen and never under the phone's menu
  const only = page.getByText(/only (Allah|God) knows the state of anyone's heart/i);
  await expect(only).toBeInViewport({ ratio: 1 });
  const menu = page.getByRole('navigation', { name: 'Main' });
  if ((page.viewportSize()?.width ?? 1280) < 640) {
    const [foot, bar] = await Promise.all([only, menu].map((x) => x.evaluate((el) => el.getBoundingClientRect().toJSON())));
    expect(foot.bottom).toBeLessThanOrEqual(bar.top);
  }
  // nothing else asks for the first tap
  await expect(page.getByRole('button', { name: 'Watch the first story' })).not.toBeInViewport();

  // one quiet way down, to the stories and every other door
  await page.getByRole('button', { name: 'Or see the stories' }).click();
  await expect(page.getByRole('button', { name: 'Watch the first story' })).toBeInViewport();
  for (const [name, to] of [['The Islamic calendar', 'calendar'], ['The story of time', 'timeline'], ['The pyramid', 'pyramid'], ['The two abodes', 'abodes'], ['More ways in', 'explore']]) {
    await expect(page.getByRole('link', { name: new RegExp(`^${name}`) })).toHaveAttribute('href', `#/${to}`);
  }
  await expect(page.getByRole('button', { name: 'Privacy', exact: true })).toBeVisible();
  // the menu's Home goes back up, and leads back here from any other page
  await menu.getByRole('link', { name: 'Home', exact: true }).click();
  await expect(start).toBeInViewport();
  await page.getByRole('link', { name: /^The two abodes/ }).click();
  await expect(page).toHaveURL(/#\/abodes$/);
  await expect(page.locator('[data-level="saqar"]')).toBeVisible();
  await menu.getByRole('link', { name: 'Home', exact: true }).click();
  await expect(start).toBeInViewport();
});

test('a first-time visitor learns what the name means, reflects, and reaches a lesson that exists', async ({ page }) => {
  await page.goto('/');
  // the verse the app is named for, with the verse itself one tap away
  await expect(page.getByRole('region', { name: 'Why it is called Amanah' })).toContainText('Humankind took it up.');
  await page.getByRole('button', { name: 'Quran 33:72' }).click();
  const verse = page.getByRole('dialog', { name: /Quran 33:72/ });
  await expect(verse.locator('p[lang="ar"]')).not.toBeEmpty();
  await expect(verse).toContainText('Indeed, we offered the Trust');
  await page.keyboard.press('Escape');
  await expect(verse).toHaveCount(0);
  await reflect(page, 2); // "Sometimes" to everything: the case that once led to an empty page
  await expect(page.getByText('Begin your climb at')).toBeVisible();
  await expect(page.getByText(/only (Allah|God) knows/i)).toBeVisible();
  await page.getByRole('button', { name: /^(Begin|Begin the stories)/ }).first().click();
  await expect(page.getByText(/still being written/)).toHaveCount(0);
});

test('someone who leaves a unit half way comes back to exactly where they were', async ({ page }) => {
  await page.goto('/');
  await reflect(page, 3);
  await page.goto('/#/unit/sabr');
  await page.getByRole('button', { name: /I know this story/ }).click();
  await page.getByRole('radio').nth(2).click();
  await page.getByRole('button', { name: /See what is taught/ }).click();
  await page.getByRole('button', { name: /Save and leave/ }).click();
  const resume = page.getByRole('region', { name: 'Continue where you left off' });
  await expect(resume).toContainText('Sabr');
  await expect(resume).toContainText('the teaching');
  await resume.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { name: /What God teaches|What Allah teaches/ })).toBeVisible();
});

test('finishing a unit lights its stone, and progress can be deleted', async ({ page }) => {
  await page.goto('/#/unit/sabr');
  await page.getByRole('button', { name: /I'm exploring Islam/ }).click();
  await page.getByRole('button', { name: /I know this story/ }).click();
  await page.getByRole('radio').nth(2).click();
  await page.getByRole('button', { name: /See what is taught/ }).click();
  for (let i = 0; i < 3; i++) await page.getByRole('button', { name: /^(Next|Check your understanding)$/ }).click();
  for (let i = 0; i < 4; i++) {
    await page.locator('section button').nth(1).click();
    await page.getByRole('button', { name: /^(Next|On to reflection)$/ }).click();
  }
  await page.getByRole('button', { name: /I've reflected/ }).click();
  await expect(page.getByText('Your Sabr stone')).toBeVisible();
  await page.getByRole('button', { name: 'Back to the pyramid' }).click();
  await expect(page).toHaveURL(/#\/pyramid/);
  await expect(page.getByRole('link', { name: /lesson 2 of 6.*finished.*Sabr/ })).toBeAttached();

  // the delete control lives in Settings now; Progress links to it
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Progress' }).click();
  await page.getByRole('button', { name: 'Settings' }).first().click();
  await expect(page).toHaveURL(/#\/settings/);
  await page.getByRole('button', { name: 'Delete my data' }).click();
  await page.getByRole('button', { name: 'Delete everything' }).click();
  await expect(page.getByText(/has been deleted/)).toBeVisible();
  await page.goto('/');
  await expect(page.getByRole('button', { name: /Watch the first story/ })).toBeVisible();
});

test('a backup can be saved, the device wiped, and the backup brought back', async ({ page }) => {
  // some progress on this device, as if a few scenes had been watched
  await page.goto('/');
  await page.evaluate(() => {
    localStorage.setItem(
      'amanah:v1',
      JSON.stringify({
        seen: { heavens: true, search: true },
        lit: { earth: true },
        last: 'search',
        learned: { '1:0': true },
        answers: {},
        journal: { '1:0': 'A note I wrote to myself.' },
        journalAt: { '1:0': '2026-11-01T10:00:00.000Z' },
        placement: null,
        units: {},
        drafts: {},
        recent: { kind: 'scene', id: 'search', title: 'The Search', at: '2026-11-01T10:00:00.000Z' },
        prefs: { sound: false, auto: true, chronicle: true, mode: 'curious', installAsked: false },
      }),
    );
  });
  await page.goto('/#/settings');
  await page.reload(); // the store reads the saved progress when the page loads
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();
  await expect(page.getByText(/2 scenes watched/)).toBeVisible();

  const download = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Save a backup' }).click(),
  ]).then(([d]) => d);
  const file = await download.path();
  expect(download.suggestedFilename()).toMatch(/^amanah-backup-\d{4}-\d{2}-\d{2}\.json$/);

  // wipe the device
  await page.getByRole('button', { name: 'Delete my data' }).click();
  await page.getByRole('button', { name: 'Delete everything' }).click();
  await expect(page.getByText(/has been deleted/)).toBeVisible();
  await expect(page.getByText(/0 scenes watched/)).toBeVisible();

  // bring the backup back
  await page.getByText('Restore from a backup').click();
  await page.locator('input[type=file]').setInputFiles(file);
  await expect(page.getByText('This backup holds')).toBeVisible();
  await page.getByRole('button', { name: 'Combine with this device' }).click();
  await expect(page.getByText(/has been combined/)).toBeVisible();

  // the progress is back
  await page.reload();
  await expect(page.getByText(/2 scenes watched/)).toBeVisible();
  await expect(page.getByText(/1 private note\.$/)).toBeVisible();
});

test('the last scene of the chronicle leads to the closing page', async ({ page }) => {
  test.setTimeout(240000);
  await page.goto('/#/scene/sovereign?beat=0');
  // play to the end of the scene: it closes a part, so its lesson is offered beside the way on (it never
  // opens by itself), and the lesson, once taken, leads on to the end
  const lesson = page.getByRole('button', { name: 'Take the short lesson' });
  await lesson.waitFor({ timeout: 120000 });
  await expect(page.getByRole('button', { name: /The end of the chronicle/ })).toBeVisible();
  await page.waitForTimeout(3000);
  await expect(page).toHaveURL(/#\/scene\/sovereign/); // auto-advance waits while a lesson is offered
  await lesson.click();
  await expect(page).toHaveURL(/#\/lesson\//, { timeout: 30_000 });
  await page.getByRole('button', { name: /I'm exploring Islam/ }).click();
  let pick = 0;
  for (let i = 0; i < 30; i++) {
    if (page.url().includes('/end')) break;
    const gold = page.locator('button.btn-gold');
    if (await gold.count()) {
      await gold.first().click().catch(() => {});
      pick = 0;
    } else {
      // a question: try the options until one is right (the gold button then appears)
      const option = page.locator('section button:not([disabled])').nth(pick);
      if (await option.count()) await option.click().catch(() => {});
      pick = (pick + 1) % 4;
    }
    await page.waitForTimeout(450);
  }
  await expect(page).toHaveURL(/#\/end/);
  await expect(page.getByRole('heading', { name: /The chronicle, from the Creation to the Day of Judgment/ })).toBeVisible();
  // counts, not a grade
  await expect(page.getByText(/of \d+ scenes/)).toBeVisible();
  await expect(page.getByText(/not a grade/)).toBeVisible();
  // the map stays reachable from the closing page
  await page.getByRole('button', { name: 'See the map' }).click();
  await expect(page).toHaveURL(/#\/map/);
});

test('the privacy page explains what is kept, and has a way home', async ({ page }) => {
  await page.goto('/#/privacy');
  await expect(page.getByRole('heading', { name: 'Your privacy' })).toBeVisible();
  await expect(page.getByText(/kept in this browser/i)).toBeVisible();
  // this suite runs the artifact build, which sends nothing (the web build's counts: usage.e2e.js)
  await expect(page.getByText(/sends nothing anywhere/i)).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Usage counts' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Back home' }).click();
  await expect(page).toHaveURL(/#\/(?:$|[^/])/);
  await expect(page.getByRole('heading', { name: 'Weigh your deeds' })).toBeVisible();
});

test('every part of the app has a way home', async ({ page }) => {
  await page.goto('/#/map');
  // the map leads back along the line, to the journey; the menu there goes home
  await page.getByRole('button', { name: 'Your journey (Esc)' }).click();
  await expect(page.getByRole('heading', { name: 'Your journey', exact: true })).toBeVisible();
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Home', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Weigh your deeds' })).toBeVisible();
  // the menu is Home, Journey, Explore, Progress: the pyramid is one of the doors in Explore
  const menu = page.getByRole('navigation', { name: 'Main' });
  await menu.getByRole('link', { name: 'Explore' }).click();
  await expect(page.getByRole('heading', { name: 'Explore', exact: true })).toBeVisible();
  // a newcomer has not reached the pyramid yet: its door waits under "Still ahead", and opens when asked
  await page.getByRole('button', { name: 'Open the pyramid now' }).click();
  await expect(page.getByRole('heading', { name: 'The Pyramid', exact: true })).toBeVisible();
  await menu.getByRole('link', { name: 'Journey' }).click();
  await expect(page).toHaveURL(/#\/story$/);
  await expect(page.getByRole('heading', { name: 'Your journey', exact: true })).toBeVisible();
  // a newcomer stands at the first steps, and any scene opens all the same: the order is never a lock
  await page.getByRole('button', { name: /^The Beginning/ }).click();
  await page.locator('a[href="#/scene/heavens"]').click();
  await expect(page).toHaveURL(/#\/scene\/heavens/);
});

test('places open as the story reaches them, each says so once, and any of them can be opened early', async ({ page }) => {
  await page.goto('/');
  const menu = page.getByRole('navigation', { name: 'Main' });
  // a newcomer's menu is Home and Journey: nothing else to learn yet
  await expect(menu.getByRole('link')).toHaveCount(2);

  // the first scene watched opens the map (and with it Explore) and Progress, and the menu says so
  await page.evaluate(() => localStorage.setItem('amanah:v1', JSON.stringify({ prefs: { usage: false }, seen: { heavens: true } })));
  await page.goto('/#/story');
  await page.reload();
  await expect(menu.getByRole('link', { name: 'Explore, something to see', exact: true })).toBeVisible();
  await expect(menu.getByRole('link', { name: 'Progress, something to see', exact: true })).toBeVisible();
  await expect(page.getByText(/Ready in Explore/)).toContainText('The map of time');

  // in Explore the new door is marked once; the rest wait under "Still ahead", each saying how it opens
  await menu.getByRole('link', { name: 'Explore, something to see', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Explore', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /^The map of time/ })).toContainText('Ready');
  const ahead = page.getByRole('region', { name: 'Still ahead' });
  await expect(ahead).toContainText('Opens with your first lesson.');
  await expect(menu.getByRole('link', { name: 'Explore', exact: true })).toBeVisible();

  // any door can be opened before its time, and stays open
  await ahead.getByRole('button', { name: 'Open the pyramid now' }).click();
  await expect(page.getByRole('heading', { name: 'The Pyramid', exact: true })).toBeVisible();
  await menu.getByRole('link', { name: 'Explore', exact: true }).click();
  await expect(page.getByRole('button', { name: /^The pyramid/ })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Open the pyramid now' })).toHaveCount(0);

  // a returning reader's home page keeps the way back into the story, under its first screen
  await menu.getByRole('link', { name: 'Home', exact: true }).click();
  await expect(page.getByRole('button', { name: /Continue the story/ })).toBeVisible();

  // Settings can show every place at once
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  const unfold = page.getByRole('switch', { name: 'Reveal places as I go' });
  await unfold.click();
  await expect(unfold).toHaveAttribute('aria-checked', 'false');
  await menu.getByRole('link', { name: /^Explore/ }).click();
  await expect(page.getByRole('region', { name: 'Still ahead' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /^The two abodes/ })).toBeVisible();
});

test('tapping a level of the pyramid climbs to it', async ({ page }) => {
  await page.goto('/#/pyramid');
  await expect(page.getByRole('button', { name: 'Find where to begin', exact: true })).toBeVisible();
  await page.getByRole('button', { name: /^Iman, What you believe/ }).dispatchEvent('click');
  await expect(page.getByRole('heading', { name: 'Iman', exact: true, level: 2 })).toBeInViewport();
  await page.getByRole('button', { name: /^Ihsan, How you worship/ }).dispatchEvent('click');
  await expect(page.getByRole('heading', { name: 'Ihsan', exact: true, level: 2 })).toBeInViewport();
});

test('a lesson chosen on the climb up the pyramid starts straight away', async ({ page }) => {
  await page.goto('/#/pyramid');
  await page.getByRole('link', { name: /^Islam · lesson 3 of 5 Zakat/ }).click();
  await expect(page).toHaveURL(/#\/unit\/zakat/);
  await page.getByRole('button', { name: /I'm exploring Islam/ }).click();
  await expect(page.getByText(/the owners of a fine garden/)).toBeVisible();
});

test('every pyramid lesson can be walked to its end', async ({ page }) => {
  test.setTimeout(240000);
  const ids = ['shahadah', 'salah', 'zakat', 'sawm', 'hajj', 'allah', 'angels', 'books', 'lastday', 'qadr', 'ikhlas', 'shukr', 'tawakkul', 'humility', 'character'];
  for (const [i, id] of ids.entries()) {
    await page.goto(`/#/unit/${id}`);
    if (i === 0) await page.getByRole('button', { name: /I'm Muslim/ }).click();
    await page.getByRole('button', { name: /I know this story/ }).click();
    await page.getByRole('radio').nth(2).click();
    await page.getByRole('button', { name: /See what is taught/ }).click();
    // the teaching has one short page for each kind of source the lesson has (a lesson with no hadith has no Sunnah page)
    for (;;) {
      const on = page.getByRole('button', { name: /^(Next|Check your understanding)$/ });
      const check = (await on.textContent()).includes('Check');
      await on.click();
      if (check) break;
    }
    // the check asks 3 to 5 questions
    const total = Number((await page.getByText(/^1 of [3-5]$/).textContent()).split(' of ')[1]);
    for (let k = 0; k < total; k++) {
      await page.locator('section button').nth(1).click();
      await page.getByRole('button', { name: /^(Next|On to reflection)$/ }).click();
    }
    await page.getByRole('button', { name: /I've reflected/ }).click();
    await expect(page.getByText(/^Your .+ stone$/)).toBeVisible();
    // the Last Day's lesson leads on to the two abodes (its unit's `see`)
    if (id === 'lastday') await expect(page.getByRole('button', { name: 'The two abodes' })).toBeVisible();
  }
});

test('the lesson after a story part asks about what was just watched', async ({ page }) => {
  await page.goto('/#/lesson/6/2');
  await page.getByRole('button', { name: /I'm exploring Islam/ }).click();
  await page.getByRole('button', { name: /Did God command you this/ }).click();
  await expect(page.getByRole('button', { name: /Next question/ })).toBeVisible();
});

test('a finished lesson offers the next one, and the next one opens', async ({ page }) => {
  await page.goto('/#/unit/shahadah');
  await page.getByRole('button', { name: /I'm exploring Islam/ }).click();
  await page.getByRole('button', { name: /I know this story/ }).click();
  await page.getByRole('radio').nth(2).click();
  await page.getByRole('button', { name: /See what is taught/ }).click();
  for (let i = 0; i < 3; i++) await page.getByRole('button', { name: /^(Next|Check your understanding)$/ }).click();
  for (let i = 0; i < 5; i++) {
    await page.locator('section button').nth(1).click();
    await page.getByRole('button', { name: /^(Next|On to reflection)$/ }).click();
  }
  await page.getByRole('button', { name: /I've reflected/ }).click();
  // with the guide on, its step is the way on and the next pyramid lesson a choice; closed, that lesson is the way on
  await expect(page.getByText(/^Next in your guide: /)).toBeVisible();
  await expect(page.getByRole('button', { name: /^Next pyramid lesson: / })).toBeVisible();
  const next = page.getByRole('button', { name: /^Next: / });
  await expect(next).toHaveCount(0);
  await page.getByRole('button', { name: 'Close the guide', exact: true }).click();
  await expect(page.getByRole('button', { name: /^Next pyramid lesson: / })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Resume the guide', exact: true })).toBeVisible();
  await expect(next).toBeVisible();
  await next.click();
  await expect(page).toHaveURL(/#\/(unit\/(?!shahadah)|story|stories|scene)/);
  await expect(page.getByText(/still being written/)).toHaveCount(0);
});

test('the About page says where the words come from and what is stored, and a wrong address says so', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'About', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'About Amanah' })).toBeVisible();
  // one line per subject; the detail opens when asked for
  await expect(page.getByText(/Sahih International/)).toBeHidden();
  await page.getByText('Where the words come from').click();
  await expect(page.getByText(/Sahih International/)).toBeVisible();
  await page.getByText('Your privacy').click();
  await expect(page.getByText(/stored only in this browser/)).toBeVisible();
  await page.getByText('What it is not').click();
  await expect(page.getByText(/only (Allah|God) knows the state of anyone's heart/i)).toBeVisible();
  await page.goto('/#/no-such-page');
  await expect(page.getByRole('heading', { name: 'That page does not exist' })).toBeVisible();
  await page.getByRole('button', { name: 'Go to the start' }).click();
  await expect(page.getByRole('button', { name: /Watch the first story/ })).toBeVisible();
});

test('a verse still waiting for its text shows its reference and a way to read it', async ({ page }) => {
  await page.goto('/#/unit/sabr?step=teaching');
  await page.getByRole('button', { name: /I'm exploring Islam/ }).click();
  const waiting = page.getByRole('link', { name: /Read this verse at quran\.com/ });
  if (await waiting.count()) await expect(waiting.first()).toHaveAttribute('href', /^https:\/\/quran\.com\/\d+\/\d+/);
  await expect(page.getByText(/appear here once it is fetched/)).toHaveCount(0);
});

test('story first: a new visitor chooses a view, may skip how Amanah works, then follows one path, with no questions before the first scene', async ({ page }) => {
  test.setTimeout(150000); // it waits for a scene's last moment to play out
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Guide', exact: true })).toBeVisible();
  // the home page never asks for a view; the choice is still at #/begin
  await page.goto('/#/begin');
  await expect(page.getByRole('heading', { name: /how would you like to explore/ })).toBeVisible();
  await page.getByRole('button', { name: /I'm exploring Islam/ }).click();
  // a newcomer is shown how Amanah works (tests/e2e/guide.e2e.js), and can skip it at once
  await expect(page).toHaveURL(/#\/guide$/);
  await page.getByRole('button', { name: 'Skip this', exact: true }).click();
  // then the guide's last step: one way on (its first step, the story), never a scene that starts by itself
  await expect(page.getByRole('heading', { name: 'That is all you need' })).toBeVisible();
  await expect(page.getByRole('switch', { name: /Sound for the stories/ })).toBeVisible();
  await expect(page.getByText(/close the guide whenever you like/)).toBeVisible();
  // an exploring reader meets the three basics first (tests/e2e/paths.e2e.js), and may go straight on from them
  await page.getByRole('button', { name: /^Start with the basics/ }).click();
  await page.getByRole('button', { name: 'Go to the stories' }).click();
  await expect(page).toHaveURL(/#\/scene\/heavens/);
  await expect(page.getByRole('radio')).toHaveCount(0);
  // the reflection questions wait on the pyramid, reached from Explore, never asked first
  await page.goto('/#/explore');
  await page.getByRole('button', { name: 'Open the pyramid now' }).click();
  await page.getByRole('button', { name: 'Find where to begin', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Before you climb' })).toBeVisible();
});

test('a path lists its stops, plays one and comes back with it marked as watched', async ({ page }) => {
  test.setTimeout(150000);
  await page.goto('/#/paths');
  await expect(page.getByRole('heading', { name: 'Choose a path' })).toBeVisible();
  await page.getByRole('link', { name: /Dreams and what they meant/ }).click();
  await expect(page.getByRole('heading', { name: 'Dreams and what they meant' })).toBeVisible();
  await expect(page.getByText('0 of 5 watched')).toBeVisible();
  await page.getByRole('link', { name: /Yusuf's dream/ }).click();
  await expect(page).toHaveURL(/#\/scene\/stars\?back=/);
  await page.goto(`/#/scene/stars?back=${encodeURIComponent('/path/dreams')}&beat=3`);
  const back = page.getByRole('button', { name: 'Back to the path', exact: true }); // the story's end, not the top bar's "Back to the path (Esc)"
  await back.waitFor({ timeout: 90000 });
  await back.click();
  await expect(page.getByText('1 of 5 watched')).toBeVisible();
});

test('one story path: Continue picks up the next scene, and the Journey page shows where you are and the lesson that closes a part', async ({ page }) => {
  const save = (state) => page.evaluate((s) => localStorage.setItem('amanah:v1', JSON.stringify(s)), state);
  const prefs = { mode: 'curious', sound: false };
  await page.goto('/');
  await save({ seen: { heavens: true, jinn: true }, last: 'jinn', prefs });
  await page.reload();
  // home: the story's button opens the next scene not yet watched
  await page.getByRole('button', { name: 'Continue the story' }).click();
  await expect(page).toHaveURL(/#\/scene\/khalifah/);

  await page.goto('/#/story');
  await expect(page.getByRole('heading', { name: 'Your journey', exact: true })).toBeVisible();
  await expect(page.getByRole('status').filter({ hasText: /^2 of \d+ scenes watched/ })).toBeVisible();
  // the chapter the reader is in stands open, with the next scene lit in it ("You are here")
  await expect(page.getByRole('button', { name: /you are here/, expanded: true })).toHaveCount(1);
  await expect(page.locator('a[aria-current="step"]')).toHaveAttribute('href', '#/scene/khalifah');
  await expect(page.getByText('Opens after the last scene of this part.').first()).toBeVisible();

  // the whole first part watched: its lesson is ready, as a step on the same path
  // (in story order: the folder lists files as text, s1, s10, s11 … s2)
  const dir = 'src/story/chapters/c1';
  const part1 = readdirSync(dir)
    .filter((f) => /^s\d+-.+\.json$/.test(f))
    .map((f) => JSON.parse(readFileSync(`${dir}/${f}`, 'utf8')))
    .sort((a, b) => a.order - b.order)
    .slice(0, 10)
    .map((s) => s.id);
  await save({ seen: Object.fromEntries(part1.map((id) => [id, true])), last: part1.at(-1), prefs });
  await page.reload();
  const ready = page.getByRole('link', { name: /^Take the lesson: / }).first();
  await expect(ready).toBeVisible();
  await ready.click();
  await expect(page).toHaveURL(/#\/lesson\/1\/0\?then=%2Fstory/);
});

test('the sky on Progress shows a star for every lesson and lights none for a new visitor', async ({ page }) => {
  await page.goto('/#/pyramid/progress');
  // one star per lesson part (55) and per pyramid unit (17)
  await expect(page.getByRole('img', { name: /Your sky: 0 of 72 stars lit/ })).toBeVisible();
});

test('the ways out lead back along the line, and no address strands anyone', async ({ page }) => {
  // a scene opened on its own (the second, so no page between stories): its top-left button and Escape go to the journey
  await page.goto('/#/scene/jinn');
  await expect(page.getByRole('button', { name: 'Your journey (Esc)' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/#\/story$/);
  await expect(page.getByRole('heading', { name: 'Your journey', exact: true })).toBeVisible();
  // a scene that does not exist, a lesson that does not exist, and the old title page's address
  await page.goto('/#/scene/nope');
  await expect(page.getByRole('heading', { name: 'That scene does not exist' })).toBeVisible();
  await page.getByRole('button', { name: 'Open your journey' }).click();
  await expect(page).toHaveURL(/#\/story$/);
  await page.goto('/#/unit/nope');
  await expect(page.getByRole('heading', { name: 'That lesson does not exist' })).toBeVisible();
  await page.getByRole('button', { name: 'See the pyramid' }).click();
  await expect(page).toHaveURL(/#\/pyramid$/);
  await page.goto('/#/chronicle');
  await expect(page.getByRole('heading', { name: 'Your journey', exact: true })).toBeVisible();
});
