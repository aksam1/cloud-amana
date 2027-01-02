// The Islamic calendar (#/calendar): today's date, the days that come back every year, and what each stands on.
// The clock is held, so the days these tests name are always the same ones.
import { expect, test } from '@playwright/test';

const open = async (page, when = '2027-01-02T15:00:00') => {
  await page.clock.setFixedTime(new Date(when));
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('amanah:v1', JSON.stringify({ prefs: { usage: false, mode: 'muslim', guide: 'done' } })));
  await page.goto('/#/calendar');
  await expect(page.getByRole('heading', { name: 'The Islamic calendar', level: 1 })).toBeVisible();
};

test('the home page and Explore lead to the calendar, which opens on today', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-01-02T15:00:00'));
  await page.goto('/');
  await page.getByRole('link', { name: /^The Islamic calendar/ }).click();
  await expect(page).toHaveURL(/#\/calendar$/);
  await expect(page.getByRole('heading', { name: /^Rajab 1448/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /^Today, 24 Rajab/ })).toContainText('Saturday, January 2, 2027');
  await expect(page.getByRole('button', { name: /^Ramadan begins.*Mon, Feb 8.*in 37 days/ })).toBeVisible();
  await page.goto('/#/explore');
  await page.getByRole('button', { name: /^The Islamic calendar/ }).click();
  await expect(page).toHaveURL(/#\/calendar$/);
});

test('Ramadan is one tap away, and the night that may be Laylatul Qadr shows its verses', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Ramadan 1448', exact: true }).click();
  await expect(page.getByRole('heading', { name: /^Ramadan 1448/ })).toContainText('Feb 8 to Mar 8, 2027');
  await page.getByRole('button', { name: /^27 Ramadan/ }).click();
  const day = page.getByRole('region', { name: /27 Ramadan/ });
  await expect(day.getByRole('heading', { name: 'It may be Laylatul Qadr' })).toBeVisible();
  await expect(day.getByText('From sunset on Fri, Mar 5, until dawn.').first()).toBeVisible();
  await day.getByRole('button', { name: /^Quran 97:1-5/ }).click();
  await expect(day.getByText('The Night of Decree is better than a thousand months.')).toBeVisible();
  // the day before it points to the coming night
  await page.getByRole('button', { name: /^26 Ramadan/ }).click();
  await expect(page.getByText('After sunset the night of 27 Ramadan begins. It may be Laylatul Qadr.')).toBeVisible();
  // the way back to today
  await page.getByRole('button', { name: 'Back to today' }).click();
  await expect(page.getByRole('heading', { name: /^Today, 24 Rajab/ })).toBeVisible();
  // and the same from the middle of the ring
  await page.getByRole('button', { name: 'Shawwal 1448', exact: true }).click();
  await page.getByRole('button', { name: 'Go to today' }).click();
  await expect(page.getByRole('heading', { name: /^Today, 24 Rajab/ })).toBeVisible();
});

test('lighting the fasts shows the weekly ones, and the days not to fast have a light of their own', async ({ page }) => {
  await open(page);
  const lights = page.getByRole('group', { name: 'Light up on the calendar' });
  const monday = page.getByRole('button', { name: /^19 Rajab, Monday/ });
  await expect(monday).not.toHaveClass(/t-fast/);
  await lights.getByRole('button', { name: 'Fasting', exact: true }).click();
  await expect(monday).toHaveClass(/t-fast/);
  await expect(page.getByRole('button', { name: /^24 Rajab/ })).toHaveClass(/dim/);
  await page.getByRole('button', { name: 'Shawwal 1448', exact: true }).click();
  const eid = page.getByRole('button', { name: /^1 Shawwal/ });
  await expect(eid).toHaveClass(/dim/);
  await lights.getByRole('button', { name: 'No fasting' }).click();
  await expect(eid).toHaveClass(/t-eid/);
  await expect(eid).not.toHaveClass(/dim/);
  await expect(page.getByText('The Eid prayer comes first. It is not a day to fast.')).toBeVisible();
  await lights.getByRole('button', { name: 'No fasting' }).click();
  await expect(page.locator('.cal-d.dim')).toHaveCount(0);
});

test('the keyboard walks the days, and a masjid a day later is remembered', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: /^24 Rajab/ }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('button', { name: /^1 Shaʿban/ })).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('button', { name: /^30 Rajab/ })).toBeFocused();

  await page.getByText('How these dates are worked out').click();
  await page.getByRole('button', { name: 'A day later' }).click();
  await page.reload();
  await expect(page.getByRole('heading', { name: /^Today, 23 Rajab/ })).toBeVisible();
  await expect(page.getByRole('button', { name: /^Ramadan begins.*Tue, Feb 9.*in 38 days/ })).toBeVisible();
});

test('what happened opens its source, goes to its day, and the left-out dates are named', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: /^Friday, 9 Dhul-Hijjah/ }).click();
  const past = page.getByRole('region', { name: 'What happened, and when' });
  await past.getByRole('button', { name: /^Quran 5:3/ }).click();
  await expect(past.getByText(/^This day I have perfected for you your religion/)).toBeVisible();
  await past.getByRole('button', { name: 'See it on the calendar' }).click();
  await expect(page.getByRole('heading', { name: /^9 Dhul-Hijjah/ })).toContainText('Saturday, May 15, 2027');
  await expect(page.getByRole('heading', { name: 'The day of Arafah' })).toBeVisible();
  await page.getByText('Days you may look for').click();
  await expect(page.getByText('The battle of Badr')).toBeVisible();
});

test('nothing on a phone runs past the edge of the screen', async ({ page }) => {
  await open(page);
  for (const name of ['Dhul-Hijjah 1448', 'Ramadan 1448']) {
    await page.getByRole('button', { name, exact: true }).click();
    const wide = await page.locator('.thin-scroll').first().evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(wide).toBeLessThanOrEqual(0);
  }
  // every day is a target a thumb can hit
  const sizes = await page.locator('.cal-d').evaluateAll((els) => els.map((el) => [el.offsetWidth, el.offsetHeight]));
  for (const [w, h] of sizes) expect(Math.min(w, h)).toBeGreaterThanOrEqual(44);
});
