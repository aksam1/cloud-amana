// The counting behind #/worth. Pure, so it can be tested without a browser.
//
// What the number is: a count of the reader's own answers, adding where a verse or sahih saying says God loves or is
// pleased with a thing, and taking away only where one says He dislikes, hates, does not like or forbids it. The
// points are this site's own. What the number is not: God's verdict (53:32: He knows who fears Him).
import data from '../data/worth.json';
import start from '../data/worth-first.json';

export const { sections: SECTIONS, factors: FACTORS, verdicts: VERDICTS, start: START } = data;

export const factorById = (id) => FACTORS.find((f) => f.id === id) || null;
export const factorsIn = (section) => FACTORS.filter((f) => f.section === section);

/**
 * Every question in the order it is asked: first the ten that make the one-minute set (worth-first.json), then the
 * rest, how you are with people first, then the heart and worship. Answers are kept by question, so the ten count
 * toward the thirty and nobody is asked twice.
 */
export const FIRST = start.first.length;
export const ORDERED = [...start.first.map(factorById), ...['character', 'people', 'heart', 'worship'].flatMap(factorsIn).filter((f) => !start.first.includes(f.id))];

/**
 * The number of the next question without an answer, after number `after` and no further than `end`; null when there
 * is none, which is when the score is shown.
 */
export function nextOpen(answers, after = 0, end = FIRST) {
  for (let n = after + 1; n <= end; n++) if (picked(ORDERED[n - 1], answers) === null) return n;
  return null;
}
/** Where "carry on" leads from the score: the rest first, then anything skipped among the ten. */
export const carryOn = (answers) => nextOpen(answers, FIRST, ORDERED.length) ?? nextOpen(answers);

/** The score itself: the points of every answer, added up from nothing. */
export const scoreOf = (answers) => FACTORS.reduce((t, f) => t + lineFor(f, answers).points, 0);

/** A question as this view words it. The exploring view may reword the ask and the answers, never what they count. */
export const asked = (f, mode) =>
  mode === 'curious' && f.curious ? { ...f, ask: f.curious.ask, options: f.options.map((o, i) => ({ ...o, text: f.curious.options[i] })) } : f;

/**
 * What a line counts, in this view's voice. To an exploring reader a ruling about God is told as Islam's, never as
 * the site speaking to them as a believer: "Islam says: God loves this".
 */
export function verdictText(text, mode) {
  if (mode !== 'curious' || /^(Not answered|Nothing|On the way)/.test(text)) return text;
  return `Islam says: ${text === 'Pleases Him' ? 'God is pleased' : text.replace(/^He\b/, 'God')}`;
}

const picked = (f, answers) => {
  const i = answers?.[f.id];
  return Number.isInteger(i) && i >= 0 && i < f.options.length ? i : null;
};

/** One line of the receipt: the answer chosen (or none), what it counts and why it is called that. */
export function lineFor(f, answers) {
  const index = picked(f, answers);
  if (index === null) return { index, verdict: null, points: 0, say: 'Not answered' };
  const option = f.options[index];
  const v = VERDICTS[option.verdict];
  return { index, verdict: option.verdict, points: v.points, say: option.say || v.say };
}

export const answeredCount = (answers, section) => (section ? factorsIn(section) : FACTORS).filter((f) => picked(f, answers) !== null).length;

/** The whole receipt: every line, each part's sum, the total and how many things fell on each side. */
export function appraise(answers) {
  const sections = SECTIONS.map((s) => {
    const lines = factorsIn(s.id).map((factor) => ({ factor, ...lineFor(factor, answers) }));
    return { ...s, lines, points: lines.reduce((n, l) => n + l.points, 0) };
  });
  const all = sections.flatMap((s) => s.lines);
  const count = (...verdicts) => all.filter((l) => verdicts.includes(l.verdict)).length;
  return {
    total: Math.max(0, START.points + sections.reduce((n, s) => n + s.points, 0)),
    sections,
    counts: { loved: count('dearest', 'loves'), pleased: count('pleases'), disliked: count('dislikes', 'forbids'), hated: count('hates'), answered: all.filter((l) => l.index !== null).length },
  };
}

/** "+100", "−60" or "0". */
export const signed = (n) => (n > 0 ? `+${n.toLocaleString('en-US')}` : n < 0 ? `−${Math.abs(n).toLocaleString('en-US')}` : '0');
