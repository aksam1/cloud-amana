import { useEffect, useMemo, useRef, useState } from 'react';
import { absentDays, ahead, CALENDAR, EVENTS, inDays, itemsOn, LIGHTS, look, nameOf, pastIn, pastOn, sourceOf, stretches } from '../lib/calendar.js';
import { dayOf, FIRST, hasYear, hijriOf, LAST, monthDays, MONTHS, moonPath, SHORT, stepMonth, today as now, weekday, write, yearDays } from '../lib/hijri.js';
import { go } from '../lib/router.js';
import { quranLink } from '../lib/site.js';
import { setPref, useStore } from '../lib/store.js';
import { inMode } from '../lib/words.js';
import { Icon } from './Ornaments.jsx';
import { Shell } from './Pyramid.jsx';
import './calendar.css';

/*
 * The Islamic calendar (#/calendar). One date is chosen at a time (`sel`, today at first) and everything follows it:
 *
 * 1. The ring: the whole Islamic year, twelve moons round, with Ramadan, the two Eids and the Hajj lit on it. Its hand
 *    points at the chosen day, and its middle shows that day's moon and both its dates. Tapping a month goes to it.
 * 2. The month: a grid of days, each with its Islamic and its common date. What comes back every year is coloured, and
 *    the buttons above it light one kind at a time (the weekly fasts show only then). Swipe, or the arrow keys.
 * 3. The day: what it is, in a line each, with its verses and sayings one tap away. Then the month's own notes, the
 *    days ahead, what comes every week, and what happened when.
 *
 * Dates: src/lib/hijri.js. What is on them, and what each entry stands on: src/data/calendar.json, read by
 * src/lib/calendar.js. Nothing is marked that a verse or a sahih hadith does not give, and the page says which
 * well-known dates it leaves out. Nobody is drawn here: only the moon. A reader whose town is a day before or after
 * says so once (`prefs.hijriShift`, kept on the device).
 */
const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const SHIFTS = [
  [-1, 'A day earlier'],
  [0, 'As shown'],
  [1, 'A day later'],
];

/** Today, kept true while the page stays open past midnight. */
function useToday() {
  const [day, setDay] = useState(() => now());
  useEffect(() => {
    const look = () => setDay(now());
    const t = setInterval(look, 60_000);
    document.addEventListener('visibilitychange', look);
    return () => {
      clearInterval(t);
      document.removeEventListener('visibilitychange', look);
    };
  }, []);
  return day;
}

export default function Calendar() {
  const mode = useStore((s) => s.prefs.mode) || 'muslim'; // no view chosen reads as the home page does
  const say = (t) => inMode(t, mode);
  const kept = useStore((s) => s.prefs.hijriShift);
  const shift = kept === 1 || kept === -1 ? kept : 0;
  const today = useToday();
  const [sel, setSel] = useState(today);
  const [light, setLight] = useState(null);
  const grid = useRef(null);
  const follow = useRef(false); // the keyboard chose the day: its button takes the focus

  const lo = FIRST + shift;
  const hi = LAST + shift;
  const day = Math.min(hi, Math.max(lo, sel));
  const at = hijriOf(day, shift);
  const here = hijriOf(Math.min(hi, Math.max(lo, today)), shift);

  const toMonth = (y, m) => setSel(y === here.y && m === here.m ? today : dayOf(y, m, 1, shift));
  const step = (by) => {
    const next = stepMonth(at.y, at.m, by);
    if (next) toMonth(...next);
  };
  const show = (d, { scroll = true } = {}) => {
    setSel(d);
    if (scroll) requestAnimationFrame(() => grid.current?.scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' }));
  };
  useEffect(() => {
    if (!follow.current) return;
    follow.current = false;
    grid.current?.querySelector(`[data-day="${day}"]`)?.focus();
  }, [day]);

  const next = useMemo(() => ahead(today, here, shift, 9), [today, shift]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Shell here="calendar" stars wide>
      <div className="cal">
        <h1 className="cal-title">The Islamic calendar</h1>
        <p className="cal-year">It is the year {here.y} after the Hijra (AH)</p>

        <div className="cal-top">
          <div className="cal-side">
            <Ring at={at} day={day} here={here} today={today} onMonth={(m) => toMonth(at.y, m)} onYear={(y) => toMonth(y, at.m)} onToday={() => setSel(today)} />
            <button type="button" className="cal-next" onClick={() => show(next[0].day)}>
              <i className={`cal-dot t-${next[0].rule.tone}`} aria-hidden="true" />
              <span>
                <b>{next[0].rule.next}</b>
                <small>{whenOf(next[0])}</small>
              </span>
              <strong>{inDays(next[0].due - today, next[0].rule.night)}</strong>
            </button>
          </div>

          <div className="cal-main" ref={grid}>
            <div className="cal-bar">
              <button type="button" className="hud-btn icon" onClick={() => step(-1)} disabled={!stepMonth(at.y, at.m, -1)} aria-label="The month before">
                <Icon name="chevron" className="h-5 w-5 rotate-90" />
              </button>
              <h2 aria-live="polite">
                {MONTHS[at.m - 1]} {at.y}
                <small>{span(at, shift)}</small>
              </h2>
              <button type="button" className="hud-btn icon" onClick={() => step(1)} disabled={!stepMonth(at.y, at.m, 1)} aria-label="The month after">
                <Icon name="chevron" className="h-5 w-5 -rotate-90" />
              </button>
            </div>
            <div className="cal-lights" role="group" aria-label="Light up on the calendar">
              {LIGHTS.map((l) => (
                <button key={l.id} type="button" className={`l-${l.id}`} aria-pressed={light === l.id} onClick={() => setLight(light === l.id ? null : l.id)}>
                  <i aria-hidden="true" />
                  {l.label}
                </button>
              ))}
            </div>
            <Month
              at={at}
              day={day}
              today={today}
              shift={shift}
              light={light}
              onPick={(d) => setSel(d)}
              onKey={(d) => {
                follow.current = true;
                setSel(Math.min(hi, Math.max(lo, d)));
              }}
              onSwipe={step}
            />
            <p className="cal-moved">
              {shift ? `Shown a day ${shift > 0 ? 'later' : 'earlier'}, as you chose.` : 'A date can move by a day with the new moon.'}{' '}
              <button type="button" onClick={() => openMethod()}>
                {shift ? 'Change it' : 'Match your masjid'}
              </button>
              {day !== today && (
                <button type="button" className="cal-today" onClick={() => setSel(today)}>
                  Back to today
                </button>
              )}
            </p>
          </div>
        </div>

        <Day key={day} at={at} day={day} today={today} shift={shift} say={say} />
        <MonthNotes key={`m${at.m}`} m={at.m} say={say} />

        <section className="cal-sec" aria-labelledby="cal-ahead">
          <h2 id="cal-ahead">The days ahead</h2>
          <ul className="cal-ahead">
            {next.slice(0, 8).map((n) => (
              <li key={n.rule.id + n.y}>
                <button type="button" onClick={() => show(n.day)}>
                  <i className={`cal-dot t-${n.rule.tone}`} aria-hidden="true" />
                  <span>
                    <b>{n.rule.next}</b>
                    <small>
                      {n.d} {MONTHS[n.m - 1]} {n.y}
                      {n.rule.night ? ', from sunset' : ''}
                    </small>
                  </span>
                  <span className="cal-when">
                    {write(n.due, 'day')}
                    <small>{inDays(n.due - today, n.rule.night)}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="cal-sec" aria-labelledby="cal-often">
          <h2 id="cal-often">Every week, every month</h2>
          <div>
            {[...CALENDAR.weekly, ...CALENDAR.monthly, CALENDAR.nightly].map((r) => (
              <Entry key={r.id} tone={r.tone} title={r.title} line={say(r.line)} sources={r.sources} />
            ))}
          </div>
        </section>

        <Past say={say} onShow={(e) => show(dayOf(at.y, e.m, e.d || 1, shift))} />

        <Method shift={shift} say={say} />
      </div>
    </Shell>
  );
}

const calm = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
/** "Dec 10 to Jan 8, 2027": the common dates a month runs between. */
function span(at, shift) {
  const from = dayOf(at.y, at.m, 1, shift);
  const to = from + monthDays(at.y, at.m) - 1;
  return `${write(from, 'short')} to ${write(to, 'short')}, ${write(to, 'yearOnly')}`;
}
/** "Mon, Feb 8", or for nights the evening they begin: "Sat, Feb 27, sunset". */
const whenOf = (n) => `${write(n.due, 'day')}${n.rule.night ? ', sunset' : ''}`;
function openMethod() {
  const el = document.getElementById('cal-method');
  if (!el) return;
  el.open = true;
  el.scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' });
}

// ── 1 · The ring of the year ──────────────────────────────

const TURN = (k) => k * 2 * Math.PI - Math.PI / 2; // 0 is the top, going round clockwise
const on = (r, k) => [(Math.cos(TURN(k)) * r).toFixed(2), (Math.sin(TURN(k)) * r).toFixed(2)];
/** An arc of radius r between two points of the year (0 to 1), clockwise, or back again. */
const arc = (r, a, b, back = false) => {
  const big = b - a > 0.5 ? 1 : 0;
  return back ? `M${on(r, b)} A${r} ${r} 0 ${big} 0 ${on(r, a)}` : `M${on(r, a)} A${r} ${r} 0 ${big} 1 ${on(r, b)}`;
};
const wedge = (r1, r2, a, b) => `M${on(r1, a)} L${on(r2, a)} A${r2} ${r2} 0 0 1 ${on(r2, b)} L${on(r1, b)} A${r1} ${r1} 0 0 0 ${on(r1, a)}Z`;

function Ring({ at, day, here, today, onMonth, onYear, onToday }) {
  const total = yearDays(at.y);
  const first = dayOf(at.y, 1, 1);
  const months = useMemo(
    () =>
      MONTHS.map((name, i) => {
        const a = (dayOf(at.y, i + 1, 1) - first) / total;
        const b = a + monthDays(at.y, i + 1) / total;
        const mid = (a + b) / 2;
        return { name, short: SHORT[i], m: i + 1, a, b, low: mid > 0.25 && mid < 0.75 };
      }),
    [at.y, first, total],
  );
  const lit = useMemo(() => stretches(at.y), [at.y]);
  const k = (dayOf(at.y, at.m, at.d) - first) / total;
  const nowAt = here.y === at.y ? (dayOf(here.y, here.m, here.d) - first + 0.5) / total : here.y > at.y ? 1 : 0;
  // the hand takes the short way round, and never spins back over the top of the year
  const turn = useRef(k * 360);
  const want = (k + 0.5 / total) * 360;
  turn.current += ((((want - turn.current) % 360) + 540) % 360) - 180;

  return (
    <div className="cal-ring">
      <svg viewBox="-182 -182 364 364" role="group" aria-label={`The Islamic year ${at.y}`}>
        <defs>
          <radialGradient id="cal-face" cx="42%" cy="38%" r="75%">
            <stop offset="0" stopColor="#fffdf3" />
            <stop offset="0.6" stopColor="#eadfbe" />
            <stop offset="1" stopColor="#b7a679" />
          </radialGradient>
          <radialGradient id="cal-glow">
            <stop offset="0" stopColor="#f7e0a3" stopOpacity="0.32" />
            <stop offset="1" stopColor="#f7e0a3" stopOpacity="0" />
          </radialGradient>
          {months.map((mo) => (
            <path key={mo.m} id={`cal-p${mo.m}`} d={arc(mo.low ? 168 : 158.5, mo.a, mo.b, mo.low)} />
          ))}
        </defs>

        <circle r="178" className="cal-rim" />
        <circle r="146" className="cal-rim" />
        <circle r="118" className="cal-rim" />

        {months.map((mo) => (
          <g
            key={mo.m}
            className={`cal-mo ${mo.m === at.m ? 'on' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`${mo.name} ${at.y}`}
            aria-pressed={mo.m === at.m}
            onClick={() => onMonth(mo.m)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return;
              e.preventDefault();
              onMonth(mo.m);
            }}
          >
            <path d={wedge(118, 178, mo.a, mo.b)} className="cal-wedge" />
            <text>
              <textPath href={`#cal-p${mo.m}`} startOffset="50%" textAnchor="middle">
                {mo.short}
              </textPath>
            </text>
          </g>
        ))}

        {/* a tick for every day, brighter where the year has already been, and a wider gap between months */}
        <g className="cal-ticks" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => {
            const t = (i + 0.5) / total;
            const [x1, y1] = on(126, t);
            const [x2, y2] = on(137, t);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={t <= nowAt ? 'gone' : ''} />;
          })}
          {lit.map((s) => (
            <path key={s.id + s.from} d={arc(131.5, (s.from + 0.08) / total, (s.from + (s.id === 'qadr' ? 1 : Math.max(s.days, 1.6)) - 0.08) / total)} className={`cal-lit t-${s.tone}`} />
          ))}
        </g>

        <g className="cal-hand" style={{ transform: `rotate(${turn.current.toFixed(2)}deg)` }} aria-hidden="true">
          <path d="M0 -142 L5.5 -120 H-5.5Z" />
          <circle cy="-113" r="3" />
        </g>

        <g aria-hidden="true">
          <circle r="104" fill="url(#cal-glow)" cy="-44" />
          <g transform="translate(0 -48)">
            <circle r="34" className="cal-dark" />
            <path d={moonPath(at.d, 34)} fill="url(#cal-face)" />
          </g>
          <text y="24" className="cal-c1">
            {at.d} {SHORT[at.m - 1]}
          </text>
          <text y="48" className="cal-c2">
            {at.y} AH
          </text>
          <text y="70" className="cal-c3">
            {write(day, 'day')}, {write(day, 'yearOnly')}
          </text>
          <text y="91" className={`cal-c4 ${day === today ? '' : 'go'}`}>
            {day === today ? 'Today' : 'Go to today'}
          </text>
        </g>
        {day !== today && (
          <circle
            r="110"
            className="cal-home"
            role="button"
            tabIndex={0}
            aria-label="Go to today"
            onClick={onToday}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return;
              e.preventDefault();
              onToday();
            }}
          />
        )}
      </svg>
      {hasYear(at.y - 1) && (
        <button type="button" className="cal-yr back" onClick={() => onYear(at.y - 1)} aria-label={`The year ${at.y - 1}`}>
          <Icon name="chevron" className="h-4 w-4 rotate-90" />
          {at.y - 1}
        </button>
      )}
      {hasYear(at.y + 1) && (
        <button type="button" className="cal-yr on" onClick={() => onYear(at.y + 1)} aria-label={`The year ${at.y + 1}`}>
          {at.y + 1}
          <Icon name="chevron" className="h-4 w-4 -rotate-90" />
        </button>
      )}
    </div>
  );
}

// ── 2 · The month ─────────────────────────────────────────

const KEYS = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

function Month({ at, day, today, shift, light, onPick, onKey, onSwipe }) {
  const first = dayOf(at.y, at.m, 1, shift);
  const len = monthDays(at.y, at.m);
  const lead = weekday(first);
  const from = useRef(null);
  return (
    <div
      className="cal-grid"
      role="group"
      aria-label={`The days of ${MONTHS[at.m - 1]} ${at.y}. The arrow keys move by a day or a week.`}
      onKeyDown={(e) => {
        if (!KEYS[e.key]) return;
        e.preventDefault();
        onKey(day + KEYS[e.key]);
      }}
      onTouchStart={(e) => {
        from.current = [e.touches[0].clientX, e.touches[0].clientY];
      }}
      onTouchEnd={(e) => {
        if (!from.current) return;
        const dx = e.changedTouches[0].clientX - from.current[0];
        const dy = e.changedTouches[0].clientY - from.current[1];
        from.current = null;
        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.6) onSwipe(dx < 0 ? 1 : -1);
      }}
    >
      {WEEK.map((w, i) => (
        <span key={w} className={`cal-wd ${i === 5 ? 'fri' : ''}`} aria-hidden="true">
          {w}
        </span>
      ))}
      {Array.from({ length: len }, (_, i) => {
        const d = first + i;
        const wd = weekday(d);
        const items = itemsOn(at.y, at.m, i + 1, wd);
        const past = pastOn(at.m, i + 1);
        const face = look(items, past, light);
        const num = write(d, 'number');
        const kind = [face.tone && `t-${face.tone}`, face.strong && 'strong', face.soft && 'soft', face.dim && 'dim', d === today && 'now', d === day && 'sel'].filter(Boolean).join(' ');
        return (
          <button
            key={d}
            type="button"
            data-day={d}
            className={`cal-d ${kind}`}
            style={i ? undefined : { gridColumnStart: lead + 1 }}
            tabIndex={d === day ? 0 : -1}
            aria-pressed={d === day}
            aria-label={[`${i + 1} ${MONTHS[at.m - 1]}`, write(d, 'long'), d === today && 'today', ...items.map((x) => x.title), ...past.map((x) => x.title)].filter(Boolean).join(', ')}
            onClick={() => onPick(d)}
          >
            {!face.strong && (
              <svg viewBox="-20 -20 40 40" className="cal-moon" aria-hidden="true">
                <path d={moonPath(i + 1, 19)} />
              </svg>
            )}
            <b>{i + 1}</b>
            <small>{num === '1' || i === 0 ? write(d, 'short') : num}</small>
            {face.past && <i className="cal-mark" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

// ── 3 · The chosen day, and its month ─────────────────────

function Day({ at, day, today, shift, say }) {
  const items = itemsOn(at.y, at.m, at.d, weekday(day));
  const past = pastOn(at.m, at.d);
  // a night comes before its day, so the evening of this day may already belong to tomorrow's
  const then = hijriOf(day + 1, shift);
  const eve = then ? itemsOn(then.y, then.m, then.d, weekday(day + 1)).find((i) => i.id === 'qadr' || (i.id === 'nights' && then.d === 1)) : null;
  return (
    <section className="cal-sec cal-day" aria-labelledby="cal-day">
      <h2 id="cal-day">
        {day === today ? 'Today, ' : ''}
        {at.d} {MONTHS[at.m - 1]}
        <small>{write(day, 'long')}</small>
      </h2>
      {items.map((i) => (
        <Entry key={i.id} tone={i.tone} title={i.title} line={say(i.line)} sources={i.sources} open note={i.night ? `From sunset on ${write(day - 1, 'day')}, until dawn.` : null} />
      ))}
      {past.map((e) => (
        <Entry key={e.id} tone="past" title={e.title} line={say(e.line)} sources={e.sources} open note={e.year ? `On this day in the year ${e.year}.` : 'On this day. The year is not given.'} scene={e.scene} />
      ))}
      {eve && (
        <p className="cal-eve">
          <i className={`cal-dot t-${eve.tone}`} aria-hidden="true" />
          {eve.id === 'qadr' ? `After sunset the night of ${then.d} Ramadan begins. It may be Laylatul Qadr.` : 'After sunset the nights of Ramadan begin.'}
        </p>
      )}
      {!items.length && !past.length && !eve && <p className="cal-none">Nothing is marked on this day.{then && ` ${then.d} ${MONTHS[then.m - 1]} begins at sunset.`}</p>}
    </section>
  );
}

function MonthNotes({ m, say }) {
  const note = CALENDAR.months[m];
  const past = pastIn(m);
  if (!note && !past.length) return null;
  return (
    <section className="cal-sec" aria-labelledby="cal-month">
      <h2 id="cal-month">The month of {MONTHS[m - 1]}</h2>
      {note && <Entry tone="month" title={note.sacred ? 'One of the four sacred months' : say(note.line)} line={note.sacred ? say(note.line) : null} sources={note.sources} open />}
      {past.map((e) => (
        <Entry key={e.id} tone="past" title={e.title} line={say(e.line)} sources={e.sources} note={e.year ? `${e.when}, year ${e.year}.` : `${e.when}.`} />
      ))}
    </section>
  );
}

// ── What happened, in order ───────────────────────────────

function Past({ say, onShow }) {
  let last = '';
  return (
    <section className="cal-sec" aria-labelledby="cal-past">
      <h2 id="cal-past">What happened, and when</h2>
      <p className="cal-lede">Each date goes only as far as the Quran or a sahih hadith gives it.</p>
      <div className="cal-past">
        {EVENTS.map((e) => {
          const group = e.year ? `Year ${e.year}` : e.after ? 'Later in Medina' : 'Before the Hijra';
          const head = group !== last;
          last = group;
          return [
            head && (
              <h3 key={group}>{group}</h3>
            ),
            <Entry key={e.id} tone="past" title={e.title} under={e.when} line={say(e.line)} sources={e.sources} scene={e.scene} onShow={e.m ? () => onShow(e) : null} />,
          ];
        })}
      </div>
    </section>
  );
}

// ── How the dates are worked out ──────────────────────────

function Method({ shift, say }) {
  const { moon, sunset, year } = CALENDAR.method;
  return (
    <section className="cal-sec cal-folds">
      <details id="cal-method">
        <summary>How these dates are worked out</summary>
        {[moon, sunset, year].map((p) => (
          <div key={p.title} className="cal-how">
            <h3>{p.title}</h3>
            <p>{say(p.line)}</p>
            {p === moon && (
              <div className="cal-shift" role="group" aria-label="Your masjid's dates">
                {SHIFTS.map(([v, label]) => (
                  <button key={v} type="button" aria-pressed={shift === v} onClick={() => setPref('hijriShift', v)}>
                    {label}
                  </button>
                ))}
              </div>
            )}
            <Sources list={p.sources} />
          </div>
        ))}
      </details>
      <details>
        <summary>{absentDays.title}</summary>
        <p className="cal-lede">{absentDays.line}</p>
        <ul className="cal-absent">
          {absentDays.items.map((a) => (
            <li key={a.title}>
              <b>{a.title}</b> {a.line}
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}

// ── One entry, and its verses and sayings ─────────────────

/** A title and a line, with what it stands on. Folded to its title unless `open`. */
function Entry({ tone = 'past', title, under, line, note, sources, open: shown = false, scene, onShow }) {
  const [open, setOpen] = useState(shown);
  const body = (
    <>
      {note && <p className="cal-note">{note}</p>}
      {line && <p>{line}</p>}
      <Sources list={sources} />
      {(scene || onShow) && (
        <p className="cal-ways">
          {onShow && (
            <button type="button" className="cal-link" onClick={onShow}>
              See it on the calendar
            </button>
          )}
          {scene && (
            <button type="button" className="cal-link" onClick={() => go(`/scene/${scene}?back=${encodeURIComponent('/calendar')}&until=${scene}`)}>
              Watch the story
            </button>
          )}
        </p>
      )}
    </>
  );
  return (
    <div className="cal-entry">
      <i className={`cal-dot t-${tone}`} aria-hidden="true" />
      <div>
        {shown ? (
          <h3>{title}</h3>
        ) : (
          <button type="button" className="cal-fold" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span>
              {under && <small>{under}</small>}
              {title}
            </span>
            <Icon name="chevron" className={`h-4 w-4 ${open ? 'rotate-180' : ''}`} />
          </button>
        )}
        {open && body}
      </div>
    </div>
  );
}

function Sources({ list = [] }) {
  const [open, setOpen] = useState(false);
  if (!list.length) return null;
  // the sources are named before they are opened; a verse cited twice in parts is named once
  const names = [...new Set(list.map(nameOf))];
  return (
    <div className="cal-src">
      <button type="button" className="cal-link" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Hide the sources' : names.join(', ')}
      </button>
      {open && list.map((s) => <Source key={s.hadith || s.ref + (s.ar || '')} s={s} />)}
    </div>
  );
}

function Source({ s }) {
  const x = sourceOf(s);
  if (s.ref)
    return (
      <figure>
        <p lang="ar" dir="rtl" className="quran text-[1.35rem] leading-[1.9]">
          {x.ar}
        </p>
        <p>{x.en}</p>
        <figcaption>
          <a href={quranLink(s.ref)} target="_blank" rel="noopener noreferrer">
            Quran {s.ref}
          </a>
          , {x.surah}
          {x.part ? ' (part of the verse)' : ''}
        </figcaption>
      </figure>
    );
  return (
    <figure>
      {x.context && <p className="cal-ctx">{x.context}</p>}
      <blockquote>“{x.en}”</blockquote>
      <figcaption>
        {x.collection} {x.number}, narrated by {x.narrator}
        {x.gradedBy ? `. Graded sahih by ${x.gradedBy}` : ''}
      </figcaption>
    </figure>
  );
}
