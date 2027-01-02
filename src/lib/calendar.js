// What the calendar knows about a day (#/calendar): the days that come back every year, every week and every month
// (src/data/calendar.json), and what happened on or in them. The dates themselves come from hijri.js. Pure, so
// calendar.test.js can walk whole years of it. Verses and sayings are only ever read by reference.
import data from '../data/calendar.json';
import sayings from '../data/calendar-hadith.json';
import hadith from '../data/hadith.json';
import ayahs from '../data/ayahs.json';
import { dayOf, FIRST_YEAR, LAST_YEAR, monthDays } from './hijri.js';

export const CALENDAR = data;
export const EVENTS = data.events;
/** Well-known dates that are left out, and why. */
export const absentDays = data.absent;

/** What the reader can light up on the calendar, in the order of its buttons. */
export const LIGHTS = [
  { id: 'fasting', label: 'Fasting' },
  { id: 'nofast', label: 'No fasting' },
  { id: 'prayer', label: 'Prayer' },
  { id: 'qadr', label: 'Laylatul Qadr' },
  { id: 'eid', label: 'Eid' },
  { id: 'hajj', label: 'Hajj' },
  { id: 'past', label: 'History' },
];

const fromEnd = (d, len) => (d < 0 ? len + 1 + d : d);
const within = (rule, d, len) => d >= fromEnd(rule.d[0], len) && d <= fromEnd(rule.d[1], len) && (!rule.odd || d % 2 === 1);

/**
 * Everything that falls on a day of an Islamic month, the weightiest first. `wd` is its day of the week.
 * No voluntary fast is ever suggested on a day when fasting is not allowed, nor in Ramadan, which is fasted already.
 */
export function itemsOn(y, m, d, wd) {
  const len = monthDays(y, m);
  const yearly = data.days.filter((r) => r.m === m && within(r, d, len));
  const noExtra = m === 9 || yearly.some((r) => r.stop);
  const named = yearly.some((r) => r.tone === 'fast' && r.strong);
  const often = [...data.monthly.filter((r) => within(r, d, len)), ...data.weekly.filter((r) => r.weekday === wd)].filter((r) => {
    if (r.tone === 'fast') return !noExtra;
    // a fast that is due anyway, or that the day is known for, is not "Friday alone"
    if (r.id === 'fridayfast') return !noExtra && !named;
    return true;
  });
  const list = [...yearly.filter((r) => !r.window), ...often, ...yearly.filter((r) => r.window)];
  return list
    .map((r) => (r.also?.[d] ? { ...r, line: `${r.line} ${r.also[d].line}`, sources: [...r.sources, ...r.also[d].sources] } : r))
    .sort((a, b) => weight(a) - weight(b));
}
const weight = (r) => (r.tone === 'eid' && r.strong ? 0 : r.tone === 'qadr' ? 1 : r.strong ? 2 : r.window ? 4 : 3);

/** What happened on this day of the year, where a verse or a sahih hadith gives the day. */
export const pastOn = (m, d) => EVENTS.filter((e) => e.m === m && e.d === d);
/** What happened in this month, where the source gives the month and not the day. */
export const pastIn = (m) => EVENTS.filter((e) => e.m === m && !e.d);

/**
 * How a day looks on the calendar: `tone` colours it, `strong` fills it, `past` marks something that happened.
 * With a `light` on, only the days that belong to it keep their colour.
 */
export function look(items, past, light = null) {
  const shown = light ? items.filter((i) => i.in.includes(light)) : items;
  // the weekly rhythm is quiet until the reader asks to see it
  const lead = shown.find((i) => !i.quiet && (light || !i.weekday)) || null;
  const hit = past.length > 0 && (!light || light === 'past');
  return { tone: lead?.tone || null, strong: !!lead?.strong, soft: !!lead?.window, past: hit, dim: !!light && !lead && !hit };
}

/**
 * The next great days from a day on: `[{ rule, day, due, y, m, d }]`, soonest first. `due` is the day to count to:
 * nights begin at sunset the evening before their day.
 */
export function ahead(day, hijri, shift = 0, n = 3) {
  const out = [];
  for (let y = hijri.y; y <= hijri.y + 1 && y <= LAST_YEAR; y++) {
    if (y < FIRST_YEAR) continue;
    for (const rule of data.days) {
      if (!rule.next) continue;
      const on = dayOf(y, rule.m, fromEnd(rule.d[0], monthDays(y, rule.m)), shift);
      const due = rule.night ? on - 1 : on;
      if (due >= day) out.push({ rule, day: on, due, y, m: rule.m, d: fromEnd(rule.d[0], monthDays(y, rule.m)) });
    }
  }
  return out.sort((a, b) => a.due - b.due).slice(0, n);
}

/** "today", "tomorrow", "in 37 days"; for a night, "tonight" and "tomorrow night". */
export const inDays = (n, night = false) => (n === 0 ? (night ? 'tonight' : 'today') : n === 1 ? `tomorrow${night ? ' night' : ''}` : `in ${n} days`);

/** The stretches of the year drawn on the ring: where each begins and how long it is, in days from 1 Muharram. */
export function stretches(y) {
  const first = dayOf(y, 1, 1);
  const out = [];
  for (const r of data.days) {
    if (!r.strong || r.id === 'lastten') continue;
    const len = monthDays(y, r.m);
    const from = dayOf(y, r.m, fromEnd(r.d[0], len)) - first;
    const days = fromEnd(r.d[1], len) - fromEnd(r.d[0], len) + 1;
    if (r.odd) for (let i = 0; i < days; i += 2) out.push({ id: r.id, tone: r.tone, from: from + i, days: 1 });
    else out.push({ id: r.id, tone: r.tone, from, days });
  }
  return out;
}

// ── Verses and sayings, by reference only ──

/** "97:1-5" → its five refs. */
export function refsOf(ref) {
  const m = /^(\d+):(\d+)(?:-(\d+))?$/.exec(String(ref));
  if (!m) return [String(ref)];
  return m[3] ? Array.from({ length: +m[3] - +m[2] + 1 }, (_, i) => `${m[1]}:${+m[2] + i}`) : [ref];
}

/** A source as it is shown: { ref, surah, ar, en } for a verse (or the part of it named), or a saying's entry. */
export function sourceOf(s) {
  if (s.hadith) return sayings[s.hadith] || hadith[s.hadith] || null;
  const list = refsOf(s.ref).map((r) => ayahs[r]);
  if (!list.every(Boolean)) return null;
  if (!s.ar) return { ref: s.ref, surah: list[0].surah, ar: list.map((a) => a.ar).join(' ۝ '), en: list.map((a) => a.en).join(' ') };
  const words = list[0].ar.split(/\s+/);
  return { ref: s.ref, surah: list[0].surah, ar: words.slice(s.ar[0], s.ar[1] + 1).join(' '), en: s.en, part: true };
}

/** A source's short name: "Quran 2:185", "Sahih Muslim 1162". */
export const nameOf = (s) => (s.ref ? `Quran ${s.ref}` : `${sourceOf(s).collection} ${sourceOf(s).number}`);
