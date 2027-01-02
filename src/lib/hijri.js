// The Islamic date, worked out on the device (#/calendar, src/components/Calendar.jsx).
//
// The months follow the Umm al-Qura calendar, the one Saudi Arabia publishes: LENGTHS holds, for each year from
// 1423 AH (March 2002) to 1500 AH (November 2077), which of its twelve months have 30 days (the rest have 29). It was
// read from the Unicode project's copy of that calendar, and hijri.test.js compares every day of it with the browser
// engine's own `islamic-umalqura` calendar, and 1448 to 1450 with the dates the Fiqh Council of North America printed.
//
// A month truly begins when its moon is seen (Quran 2:185, Sahih al-Bukhari 1909), so a town can be a day before or
// after this: `shift` moves every date by that many days (1: the month began a day later there).
//
// A "day" here is a whole number: days since 1 January 1970, with no time of day and no time zone.

export const FIRST_YEAR = 1423;
export const LAST_YEAR = 1500;
const FIRST_DAY = 11761; // 1 Muharram 1423 = 15 March 2002

// one number a year, in base 16: bit 0 is Muharram, bit 11 Dhul-Hijjah; a set bit is a month of 30 days
const LENGTHS = (
  'a95 52d 5ad b6a 6d4 dc9 d92 aa6 956 2ae 56d 36a b55 aaa 94d 49d 95d 2ba 5b5 5aa d55 a9a 92e 26e 55d ada ' +
  '6d4 6a5 b27 a4d 4ad 56d b5a 754 f49 e92 d26 a56 356 6b5 baa b92 b25 68b a9b 55a ada 5b4 da9 b52 a9a 536 ' +
  '276 575 af2 6d4 6a9 555 2ad 4bd 9ba 574 b69 b52 a95 52d a5d 4da ad9 6b2 e95 e2a c96 92e aad 56a d65 d4a'
)
  .split(' ')
  .map((h) => parseInt(h, 16));

// the day each month begins: STARTS[(year - 1423) * 12 + month - 1], and one more for the day after the last
const STARTS = [FIRST_DAY];
for (const bits of LENGTHS) for (let m = 0; m < 12; m++) STARTS.push(STARTS[STARTS.length - 1] + ((bits >> m) & 1 ? 30 : 29));

export const FIRST = STARTS[0];
export const LAST = STARTS[STARTS.length - 1] - 1;

export const MONTHS = ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', 'Shaʿban', 'Ramadan', 'Shawwal', 'Dhul-Qaʿdah', 'Dhul-Hijjah'];
/** The same, short enough for the ring of the year. */
export const SHORT = ['Muharram', 'Safar', 'Rabi I', 'Rabi II', 'Jumada I', 'Jumada II', 'Rajab', 'Shaʿban', 'Ramadan', 'Shawwal', 'Dhul-Qaʿdah', 'Dhul-Hijjah'];

const at = (y, m) => (y - FIRST_YEAR) * 12 + m - 1;
export const hasYear = (y) => y >= FIRST_YEAR && y <= LAST_YEAR;

/** How many days a month has, and a year. */
export const monthDays = (y, m) => STARTS[at(y, m) + 1] - STARTS[at(y, m)];
export const yearDays = (y) => STARTS[at(y, 12) + 1] - STARTS[at(y, 1)];

/** The day an Islamic date falls on. */
export const dayOf = (y, m, d, shift = 0) => STARTS[at(y, m)] + d - 1 + shift;

/** The Islamic date of a day: { y, m, d }, or null outside the years held here. */
export function hijriOf(day, shift = 0) {
  const n = day - shift;
  if (n < FIRST || n > LAST) return null;
  let lo = 0;
  let hi = STARTS.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (STARTS[mid] <= n) lo = mid;
    else hi = mid;
  }
  return { y: FIRST_YEAR + Math.floor(lo / 12), m: (lo % 12) + 1, d: n - STARTS[lo] + 1 };
}

/** The month before or after: [year, month], or null past either end. */
export function stepMonth(y, m, by) {
  const n = y * 12 + (m - 1) + by;
  const next = [Math.floor(n / 12), (n % 12) + 1];
  return hasYear(next[0]) ? next : null;
}

/** A date on the reader's own clock, as a day. */
export const today = (now = new Date()) => Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5;
/** 0 Sunday … 6 Saturday (1 January 1970 was a Thursday). */
export const weekday = (day) => (((day + 4) % 7) + 7) % 7;

const FORMATS = {
  long: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
  day: { weekday: 'short', month: 'short', day: 'numeric' },
  short: { month: 'short', day: 'numeric' },
  number: { day: 'numeric' },
  yearOnly: { year: 'numeric' },
};
const made = {};
/** A day written the way the site writes dates: `write(day, 'long')` is "Saturday, January 2, 2027". */
export const write = (day, as = 'long') => (made[as] ||= new Intl.DateTimeFormat('en-US', { ...FORMATS[as], calendar: 'gregory', timeZone: 'UTC' })).format(new Date(day * 864e5));

/** How much of the moon's face is lit on a day of the month, 0 to 1, and whether it is still growing. Roughly: for a picture. */
export function moonOf(d) {
  const turn = Math.min(1, Math.max(0, d / 29.53));
  return { lit: (1 - Math.cos(turn * 2 * Math.PI)) / 2, growing: turn < 0.5 };
}

/** The lit part of a moon of radius r around 0,0, as an SVG path (the right side first, as it is seen north of the equator). */
export function moonPath(d, r) {
  const { lit, growing } = moonOf(d);
  const k = (r * (1 - 2 * lit)).toFixed(2);
  const side = growing ? 1 : 0;
  // the outer edge, then back along the line between light and dark (an ellipse that bulges one way, then the other)
  return `M0 ${-r} A${r} ${r} 0 0 ${side} 0 ${r} A${Math.abs(k)} ${r} 0 0 ${+k > 0 === growing ? 0 : 1} 0 ${-r}Z`;
}
