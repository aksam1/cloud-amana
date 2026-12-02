// Keeps the Firestore rules and the app in step.
//
// firestore.rules refuses any usage document whose text does not match the shapes the app makes. If the two
// drift apart, either the app's counts are silently refused (a new event name the rules do not know), or the
// rules let through what they should not. This test reads the patterns out of firestore.rules itself, runs
// the same checks in JavaScript, and asks two things:
//   · whatever buildDoc() makes, from any input at all, the rules accept
//   · junk posted by hand (free text, an email, a web address, a code, a bad page name) the rules refuse
// The rules use RE2, which matches the whole string; the patterns here use only syntax RE2 and JavaScript
// read the same way, so each is wrapped in ^(?:…)$ to match the whole string too.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  buildDoc,
  eventName,
  EVENTS,
  isAllowedEvent,
  MAX_COUNT,
  MAX_ERROR_LEN,
  MAX_ERRORS,
  MAX_EVENTS,
  MAX_ROUTES,
  MAX_SECONDS,
  plainText,
  referrerHost,
  routeName,
  scrubError,
} from './usageRules.js';

const rules = readFileSync(new URL('../../firestore.rules', import.meta.url), 'utf8');

/** One pattern from the rules, found by the text around it. */
function grab(re) {
  const m = rules.match(re);
  if (!m) throw new Error(`firestore.rules no longer has ${re}`);
  return m[1];
}
const whole = (p) => new RegExp(`^(?:${p})$`);
const listOf = (p, sep) => whole(`(${p}(${sep}${p})*)?`);

const EVENT = grab(/let event = '([^']+)';/);
const ROUTE = grab(/let route = '([^']+)';/);
const PRINTABLE = whole(grab(/let printable = '([^']+)';/));
const FORBIDDEN = [...rules.matchAll(/!text\.matches\('([^']+)'\)/g)].map((m) => whole(m[1]));
const LANG = whole(grab(/data\.lang\.matches\('([^']+)'\)/));
const REF = whole(grab(/data\.ref\.matches\('([^']+)'\)/));
const EVENTS_RE = listOf(EVENT, ',');
const ROUTES_RE = listOf(ROUTE, ',');

const NOW = Date.parse('2026-12-01T12:00:00Z');

/** The ev create rule of firestore.rules, in JavaScript, for a document as buildDoc() makes it. */
function rulesAccept(doc, now = NOW) {
  const isInt = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi;
  if (Object.keys(doc).sort().join(',') !== 'app,d,dev,err,ev,exp,lang,p,pv,ref,ret,sec,v') return false;
  if (doc.v !== 1) return false;
  if (typeof doc.d !== 'string' || !/^20[0-9]{2}-[01][0-9]-[0-3][0-9]$/.test(doc.d)) return false;
  if (!isInt(doc.p, 0, 1000)) return false;
  if (!['phone', 'tablet', 'desktop'].includes(doc.dev)) return false;
  if (typeof doc.lang !== 'string' || !LANG.test(doc.lang)) return false;
  if (typeof doc.ref !== 'string' || !REF.test(doc.ref)) return false;
  if (typeof doc.app !== 'boolean') return false;
  if (!['new', '1d', '2-7d', '8-30d', '31d+'].includes(doc.ret)) return false;
  if (!isInt(doc.sec, 0, 14400)) return false;
  // pv
  if (!doc.pv || typeof doc.pv !== 'object' || Array.isArray(doc.pv)) return false;
  const keys = Object.keys(doc.pv);
  if (keys.length > 30 || !ROUTES_RE.test(keys.join(','))) return false;
  if (!Object.values(doc.pv).every((n) => isInt(n, 0, 10000))) return false;
  // ev
  if (!Array.isArray(doc.ev) || doc.ev.length > 120) return false;
  if (!doc.ev.every((e) => typeof e === 'string') || !EVENTS_RE.test(doc.ev.join(','))) return false;
  // err
  if (!Array.isArray(doc.err) || doc.err.length > 5) return false;
  if (!doc.err.every((e) => typeof e === 'string' && e.length <= 140)) return false;
  const text = doc.err.join('|');
  if (!PRINTABLE.test(text) || FORBIDDEN.some((re) => re.test(text))) return false;
  // exp
  const exp = Date.parse(doc.exp);
  if (!(exp > now && exp < now + 100 * 864e5)) return false;
  return true;
}

const valid = () =>
  buildDoc({ now: NOW, part: 0, device: 'phone', lang: 'en', ref: 'google.com', app: true, ret: '2-7d', seconds: 120, routes: { scene: 1 }, events: ['scene.start:heavens'], errors: ['boom'] });

/** A small seeded random source, so the junk is the same on every run. */
function random(seed = 7) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}
const ALPHABET = 'abcAZ09 @.:/-_\n\t"\'`é—…😀١٢٣٤٥:https://www.x.y/?q=1 a@b.com 5551234 #';

describe('the rules and the app agree', () => {
  it('still has every pattern this test reads', () => {
    expect(FORBIDDEN.length).toBe(2);
    expect(rules).toContain("ev.join(',').matches('(' + event + '(,' + event + ')*)?')");
    expect(rules).toContain("pv.keys().join(',').matches('(' + route + '(,' + route + ')*)?')");
    expect(rules).toContain("let text = errs.join('|');");
  });

  it('uses the same limits', () => {
    expect(rules).toContain(`vals[i] <= ${MAX_COUNT}`);
    expect(rules).toContain(`pv.size() <= ${MAX_ROUTES}`);
    expect(rules).toContain(`ev.size() <= ${MAX_EVENTS}`);
    expect(rules).toContain(`errs.size() <= ${MAX_ERRORS}`);
    expect(rules).toContain(`errs[i].size() <= ${MAX_ERROR_LEN}`);
    expect(rules).toContain(`data.sec <= ${MAX_SECONDS}`);
    // the page counts are checked place by place, for places 0 to 29
    expect(rules).toMatch(/okCountsFrom\(pv\.values\(\), 20\)/);
  });

  it('accepts every event the app can name', () => {
    const args = {
      'scene.start': ['heavens'],
      'scene.end': ['adam-garden'],
      'scene.leave': ['heavens', 12],
      'lesson.done': [3, 2],
      question: [19, 4, 2, true],
      'unit.start': ['salah'],
      'unit.done': ['salah'],
      'path.start': ['curious-1'],
    };
    const names = Object.keys(EVENTS).map((kind) => eventName(kind, ...(args[kind] || [])));
    expect(names.every(Boolean)).toBe(true);
    for (const n of names) expect(EVENTS_RE.test(n)).toBe(true);
    expect(EVENTS_RE.test(names.join(','))).toBe(true);
  });

  it('judges an event name exactly as the app does', () => {
    const corpus = [
      'scene.start:heavens', 'scene.end:a-b-1', 'scene.leave:x:999', 'scene.leave:x:1000', 'lesson.done:3/2', 'q:3/2:1:0',
      'q:3/2:1:2', 'unit.start:salah', 'unit.done:salah', 'unit.stop:salah', 'path.start:p', 'placement.done', 'end.reached',
      'install.prompt', 'install.done', 'offline.chunk', 'backup.export', 'backup.restore', 'signin.done', 'sync.error',
      'report.sent', 'scene.start:Heavens', 'scene.start:', `scene.start:${'x'.repeat(40)}`, `scene.start:${'x'.repeat(41)}`,
      'scenexstart:heavens', 'answer:Allah', 'email:a@b.com', 'scene.start:heavens?beat=2', 'hello', 'placement.done ',
    ];
    for (const name of corpus) expect([name, EVENTS_RE.test(name)]).toEqual([name, isAllowedEvent(name)]);
  });

  it('accepts whatever buildDoc() makes, even from junk', () => {
    const rnd = random();
    const junk = (n) => Array.from({ length: n }, () => ALPHABET[Math.floor(rnd() * ALPHABET.length)]).join('');
    for (let i = 0; i < 300; i += 1) {
      const doc = buildDoc({
        now: NOW,
        part: Math.floor(rnd() * 5000) - 10,
        device: junk(6),
        lang: junk(2),
        ref: i % 3 ? junk(20) : referrerHost(`https://${junk(10)}.com/x`, 'here'),
        app: rnd() > 0.5,
        ret: junk(4),
        seconds: rnd() * 1e6,
        routes: Object.fromEntries(Array.from({ length: 40 }, () => [i % 2 ? routeName(`#/${junk(8)}`) : junk(8), rnd() * 1e6])),
        events: Array.from({ length: 200 }, () => (rnd() > 0.5 ? 'scene.start:heavens' : junk(20))),
        errors: Array.from({ length: 8 }, () => (rnd() > 0.5 ? scrubError(new Error(junk(300))) : junk(300))),
      });
      expect(rulesAccept(doc)).toBe(true);
    }
  });

  it('cleans an error until the rules take it', () => {
    const nasty = [
      'mail me at a@b.com', 'HTTPS://EXAMPLE.COM/x', 'http://', 'call 555-1234', 'line\nbreak\ttab', 'naïve café — ok…',
      'emoji 😀 here', 'arabic digits ١٢٣٤', '@@@', 'x'.repeat(500),
    ];
    for (const raw of nasty) expect(rulesAccept({ ...valid(), err: [plainText(raw)] })).toBe(true);
  });

  it('refuses junk posted by hand', () => {
    const bad = [
      { ev: ['hello'] },
      { ev: ['scene.start:Heavens'] },
      { ev: ['scene.start:heavens', ''] },
      { ev: ['email:a@b.com'] },
      { ev: [1] },
      { err: ['mail me at a@b.com'] },
      { err: ['call 5551234'] },
      { err: ['see https://x.y/z'] },
      { err: ['see HTTP://x.y/z'] },
      { err: ['line\nbreak'] },
      { err: ['café'] },
      { err: ['x'.repeat(141)] },
      { err: ['a', 'b', 'c', 'd', 'e', 'f'] },
      { pv: { 'Bad Key': 1 } },
      { pv: { 'a@b': 1 } },
      { pv: { scene: '1' } },
      { pv: { scene: 20000 } },
      { pv: { scene: -1 } },
      { pv: { scene: 1.5 } },
      { ref: 'evil.com/path' },
      { ref: 'a@b.com' },
      { lang: 'EN' },
      { lang: 'e' },
      { mode: 'muslim' },
    ];
    expect(rulesAccept(valid())).toBe(true);
    for (const change of bad) expect([change, rulesAccept({ ...valid(), ...change })]).toEqual([change, false]);
  });
});
