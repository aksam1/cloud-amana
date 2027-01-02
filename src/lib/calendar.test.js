import { describe, expect, it } from 'vitest';
import ayahs from '../data/ayahs.json';
import sayings from '../data/calendar-hadith.json';
import hadith from '../data/hadith.json';
import { absentDays, ahead, CALENDAR, EVENTS, inDays, itemsOn, look, pastIn, pastOn, refsOf, sourceOf, stretches } from './calendar.js';
import { dayOf, hijriOf, monthDays, weekday } from './hijri.js';
import { sceneById } from './story.js';

const entries = [...CALENDAR.days, ...CALENDAR.weekly, ...CALENDAR.monthly, CALENDAR.nightly, ...Object.values(CALENDAR.months), ...EVENTS, ...Object.values(CALENDAR.method), ...CALENDAR.days.flatMap((d) => Object.values(d.also || {}))];
const on = (y, m, d) => itemsOn(y, m, d, weekday(dayOf(y, m, d)));
const ids = (y, m, d) => on(y, m, d).map((i) => i.id);

describe('what the calendar stands on', () => {
  it('gives every entry a verse or a sahih hadith that is on file', () => {
    for (const e of entries) {
      expect(e.sources?.length, e.id || e.title || e.line).toBeGreaterThan(0);
      for (const s of e.sources) expect(sourceOf(s), JSON.stringify(s)).toBeTruthy();
    }
  });

  it('uses only sahih hadith, and names who graded any outside al-Bukhari and Muslim', () => {
    for (const [id, h] of Object.entries(sayings)) {
      if (id.startsWith('_')) continue;
      expect(h.grade, id).toMatch(/^Sahih\b/);
      expect(h.collection && h.number && h.narrator && h.en, id).toBeTruthy();
      if (!/Bukhari|Muslim/.test(h.collection)) expect(h.gradedBy, id).toBeTruthy();
      expect(hadith[id], `${id} is kept in one file only`).toBeUndefined();
      expect(h.en + (h.context || ''), id).not.toMatch(/[؀-ۿ]/);
    }
    const used = new Set(entries.flatMap((e) => e.sources.map((s) => s.hadith)));
    expect(Object.keys(sayings).filter((id) => !id.startsWith('_') && !used.has(id))).toEqual([]);
  });

  it('quotes part of a verse only in words that are really in it', () => {
    for (const s of entries.flatMap((e) => e.sources).filter((x) => x.ref)) {
      for (const r of refsOf(s.ref)) expect(ayahs[r], r).toBeTruthy();
      expect(!!s.ar, s.ref).toBe(!!s.en);
      if (!s.ar) continue;
      expect(ayahs[s.ref].en, s.ref).toContain(s.en);
      expect(s.ar[0] >= 0 && s.ar[0] <= s.ar[1] && s.ar[1] < ayahs[s.ref].ar.split(/\s+/).length, s.ref).toBe(true);
    }
  });

  it('types no Arabic, writes God in its own lines, and keeps each line short', () => {
    const lines = [...entries, ...absentDays.items].map((e) => `${e.title || ''} ${e.line || ''}`);
    for (const t of lines) {
      expect(t).not.toMatch(/[؀-ۿ]/);
      expect(t).not.toMatch(/\bAllah\b/);
      expect(t.split(/\s+/).length, t).toBeLessThanOrEqual(34);
    }
    for (const e of EVENTS) if (e.scene) expect(sceneById[e.scene], e.scene).toBeTruthy();
  });
});

describe('the days of the year', () => {
  const YEARS = Array.from({ length: 30 }, (_, i) => 1448 + i);

  it('never suggests a fast on the two Eids or the days of Tashriq, nor an extra one in Ramadan', () => {
    for (const y of YEARS) {
      for (const [m, d] of [[10, 1], [12, 10], [12, 11], [12, 12], [12, 13]]) expect(on(y, m, d).filter((i) => i.tone === 'fast'), `${y} ${m} ${d}`).toEqual([]);
      for (let d = 1; d <= monthDays(y, 9); d++) expect(on(y, 9, d).filter((i) => i.tone === 'fast'), `${y} 9 ${d}`).toEqual([]);
      expect(ids(y, 12, 13)).toContain('tashriq');
      expect(ids(y, 12, 14)).toContain('white');
    }
  });

  it('marks Laylatul Qadr on the five odd nights of the last ten, all alike', () => {
    for (const y of YEARS) {
      const nights = Array.from({ length: monthDays(y, 9) }, (_, i) => i + 1).filter((d) => ids(y, 9, d).includes('qadr'));
      expect(nights).toEqual([21, 23, 25, 27, 29]);
    }
    expect(on(1448, 9, 27)[0].line).toContain('Ubayy');
    expect(on(1448, 9, 25)[0].line).not.toContain('Ubayy');
  });

  it('warns of the last two days before Ramadan, whatever the month’s length', () => {
    for (const y of YEARS) {
      const len = monthDays(y, 8);
      expect(ids(y, 8, len)).toContain('early');
      expect(ids(y, 8, len - 1)).toContain('early');
      expect(ids(y, 8, len - 2)).not.toContain('early');
    }
  });

  it('marks none of the dates it says it leaves out', () => {
    for (const [m, d] of [[3, 12], [7, 27], [9, 17]]) {
      expect(pastOn(m, d)).toEqual([]);
      expect(CALENDAR.days.filter((r) => r.m === m && m !== 9 && r.d[0] <= d && r.d[1] >= d)).toEqual([]);
    }
    expect(CALENDAR.days.some((r) => r.m === 8 && r.d[0] === 15)).toBe(false);
  });

  it('keeps the weekly fasts quiet until they are asked for, and dims what does not belong', () => {
    const monday = Array.from({ length: 29 }, (_, i) => i + 1).find((d) => weekday(dayOf(1448, 4, d)) === 1 && !(d >= 13 && d <= 15));
    const items = on(1448, 4, monday);
    expect(items.map((i) => i.id)).toEqual(['monday']);
    expect(look(items, []).tone).toBeNull();
    expect(look(items, [], 'fasting')).toMatchObject({ tone: 'fast', dim: false });
    expect(look(items, [], 'eid').dim).toBe(true);
    expect(look(on(1448, 1, 10), pastOn(1, 10), 'past')).toMatchObject({ past: true, dim: false });
    expect(look(on(1448, 9, 21), [], 'fasting').tone).toBe('ramadan');
  });

  it('lists the great days ahead in order, and carries on into the next year', () => {
    const day = dayOf(1448, 7, 24);
    const list = ahead(day, hijriOf(day), 0, 9);
    expect(list.map((a) => a.rule.id)).toEqual(['ramadan', 'lastten', 'fitr', 'ten', 'arafah', 'adha', 'newyear', 'ashura', 'ramadan']);
    expect(list[0].day - day).toBe(37);
    expect(ahead(day, hijriOf(day - 1, 0), 1, 1)[0].day).toBe(list[0].day + 1);
    expect(stretches(1448).map((s) => s.id)).toEqual(expect.arrayContaining(['ramadan', 'fitr', 'arafah', 'adha']));
    expect(stretches(1448).filter((s) => s.id === 'qadr')).toHaveLength(5);
  });

  it('counts to the evening a night begins, not to the day after it', () => {
    const day = dayOf(1448, 9, 20);
    const [first] = ahead(day, hijriOf(day), 0, 1);
    expect(first).toMatchObject({ day: day + 1, due: day, d: 21 });
    expect(inDays(first.due - day, first.rule.night)).toBe('tonight');
    expect(ahead(day + 1, hijriOf(day + 1), 0, 1)[0].rule.id).toBe('fitr');
  });

  it('lights the days not to fast apart from the days to fast', () => {
    for (const [m, d] of [[10, 1], [12, 10], [12, 11], [12, 12], [12, 13]]) {
      expect(look(on(1448, m, d), [], 'nofast').dim, `${m} ${d}`).toBe(false);
      expect(look(on(1448, m, d), [], 'fasting').dim, `${m} ${d}`).toBe(true);
    }
    expect(look(on(1448, 12, 9), [], 'nofast').dim).toBe(true);
  });

  it('dates what happened only as far as a source goes', () => {
    expect(pastOn(12, 9).map((e) => e.year)).toEqual([10]);
    expect(pastIn(9).map((e) => e.id)).toEqual(['quran', 'mecca']);
    for (const e of EVENTS) if (e.d) expect(e.m, e.id).toBeTruthy();

    const years = EVENTS.map((e) => e.year).filter(Boolean);
    expect(years).toEqual([...years].sort((a, b) => a - b));
  });
});
