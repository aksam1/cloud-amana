import { describe, expect, it } from 'vitest';
import { dayOf, FIRST, FIRST_YEAR, hijriOf, LAST, LAST_YEAR, monthDays, moonOf, moonPath, stepMonth, today, weekday, write, yearDays } from './hijri.js';

const iso = (day) => new Date(day * 864e5).toISOString().slice(0, 10);

describe('the Islamic date', () => {
  it('gives the same date as the published Umm al-Qura calendar on every day it holds', () => {
    const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' });
    expect(f.resolvedOptions().calendar).toBe('islamic-umalqura');
    const wrong = [];
    for (let day = FIRST; day <= LAST; day++) {
      const p = Object.fromEntries(f.formatToParts(new Date(day * 864e5)).map((x) => [x.type, x.value]));
      const h = hijriOf(day);
      if (`${h.y}-${h.m}-${h.d}` !== `${p.year}-${p.month}-${p.day}` || dayOf(h.y, h.m, h.d) !== day) wrong.push(iso(day));
    }
    expect(wrong).toEqual([]);
  });

  // the months as the Fiqh Council of North America printed them (fiqhcouncil.org/calendar, read on 2 January 2027)
  it('agrees with the calendar printed for North America for 1448, 1449 and 1450', () => {
    const printed = {
      1448: '2026-06-16 2026-07-15 2026-08-14 2026-09-12 2026-10-12 2026-11-11 2026-12-10 2027-01-09 2027-02-08 2027-03-09 2027-04-08 2027-05-07',
      1449: '2027-06-06 2027-07-05 2027-08-03 2027-09-02 2027-10-01 2027-10-31 2027-11-29 2027-12-29 2028-01-28 2028-02-26 2028-03-27 2028-04-26',
      1450: '2028-05-25 2028-06-24 2028-07-23 2028-08-22 2028-09-20 2028-10-19 2028-11-18 2028-12-17 2029-01-16 2029-02-14 2029-03-16 2029-04-15',
    };
    for (const [y, dates] of Object.entries(printed)) expect(dates.split(' ').map((_, i) => iso(dayOf(+y, i + 1, 1))).join(' '), y).toBe(dates);
  });

  it('moves every date by the reader’s own day, both ways', () => {
    const d = dayOf(1448, 9, 1);
    expect(hijriOf(d + 1, 1)).toEqual({ y: 1448, m: 9, d: 1 });
    expect(hijriOf(d, 1)).toEqual({ y: 1448, m: 8, d: 30 });
    expect(hijriOf(d - 1, -1)).toEqual({ y: 1448, m: 9, d: 1 });
    expect(dayOf(1448, 9, 1, 1)).toBe(d + 1);
  });

  it('holds 1423 to 1500 and says so past them', () => {
    expect(hijriOf(FIRST)).toEqual({ y: FIRST_YEAR, m: 1, d: 1 });
    expect(hijriOf(LAST)).toMatchObject({ y: LAST_YEAR, m: 12 });
    expect(hijriOf(FIRST - 1)).toBeNull();
    expect(hijriOf(LAST + 1)).toBeNull();
    expect(stepMonth(LAST_YEAR, 12, 1)).toBeNull();
    expect(stepMonth(FIRST_YEAR, 1, -1)).toBeNull();
    expect(stepMonth(1448, 12, 1)).toEqual([1449, 1]);
    for (let y = FIRST_YEAR; y <= LAST_YEAR; y++) expect([354, 355]).toContain(yearDays(y));
    expect(monthDays(1448, 9)).toBe(29);
  });

  it('reads today from the device’s own clock, and writes it plainly', () => {
    const d = today(new Date(2027, 0, 2, 23, 59));
    expect(iso(d)).toBe('2027-01-02');
    expect(hijriOf(d)).toEqual({ y: 1448, m: 7, d: 24 });
    expect(weekday(d)).toBe(6);
    expect(write(d, 'long')).toBe('Saturday, January 2, 2027');
  });

  it('draws a thin moon at both ends of the month and a full one in the middle', () => {
    expect(moonOf(1).lit).toBeLessThan(0.05);
    expect(moonOf(1).growing).toBe(true);
    expect(moonOf(15).lit).toBeGreaterThan(0.98);
    expect(moonOf(29).lit).toBeLessThan(0.05);
    expect(moonOf(29).growing).toBe(false);
    for (let d = 1; d <= 30; d++) expect(moonPath(d, 20)).not.toMatch(/NaN|undefined/);
  });
});
