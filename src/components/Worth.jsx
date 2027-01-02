import { useEffect, useRef, useState } from 'react';
import { animate, motion, useReducedMotion } from 'motion/react';
import ayahs from '../data/ayahs.json';
import hadithData from '../data/hadith.json';
import { clearWorth, markFound, saveWorthAnswer, useStore } from '../lib/store.js';
import { inMode, useMode } from '../lib/words.js';
import { go } from '../lib/router.js';
import { arabicWords } from '../lib/story.js';
import { useTitle } from '../lib/title.js';
import { FIRST, ORDERED, VERDICTS, answeredCount, appraise, asked, carryOn, factorById, lineFor, nextOpen, scoreOf, signed, verdictText } from '../lib/worth.js';
import Doors from './Doors.jsx';
import { Icon } from './Ornaments.jsx';
import { Disclaimer, Shell } from './Pyramid.jsx';

const H1 = 'font-display text-[1.9rem] font-semibold leading-tight text-gold-hi tiny:text-[1.55rem]';
const H2 = 'font-display text-[1.35rem] font-semibold leading-tight text-gold-hi';
const BODY = 'font-body text-[1.12rem] leading-snug text-ivory/85';
const QUIET = 'font-body text-[1.02rem] italic leading-snug text-ivory/65';
const CARD = 'rounded-2xl border border-gold/30 bg-black/30 p-4';
const LINK = 'inline-flex min-h-[44px] min-w-[44px] items-center font-body text-[1rem] font-semibold text-gold-hi underline decoration-gold/40 underline-offset-4';
const tone = (n) => (n > 0 ? 'text-[#9fd89a]' : n < 0 ? 'text-[#ff9a85]' : 'text-ivory/55');

/** A number that runs to its new value (at once with reduced motion). `from` is where it starts when first shown. */
function useCount(target, from = target) {
  const still = useReducedMotion();
  const [shown, setShown] = useState(from);
  const at = useRef(from);
  useEffect(() => {
    if (still) {
      at.current = target;
      setShown(target);
      return undefined;
    }
    const run = animate(at.current, target, {
      duration: 0.7,
      ease: 'easeOut',
      onUpdate: (v) => {
        at.current = v;
        setShown(Math.round(v));
      },
    });
    return () => run.stop();
  }, [target, still]);
  return still ? target : shown;
}

/**
 * #/worth, "Weigh your deeds": the home page's own question (Home in Pyramid.jsx). Ten quick questions, one tap each,
 * then a basic score; whoever wants more carries on with the other twenty, each with the verse or sahih saying it
 * stands on. Character first, worded for anyone; then the heart and worship. At the end, what the answers come to, a
 * story to carry, and the ways on.
 *
 * #/worth (the home page, or the score once there is one), #/worth/quiz (the next open question), #/worth/quiz/<n>
 * (question n of 30; 1 to 10 are the quick ones; ?one=1 comes straight back to the score), #/worth/result,
 * #/worth/why/<question>, #/worth/how. Answers stay on this device.
 */
export default function Worth({ route }) {
  const { mode: chosen } = useMode();
  // the home page's line says Allah, so a visitor who has not chosen a view yet reads Allah here too
  const mode = chosen || 'muslim';
  const say = (text) => inMode(text, mode);
  const stored = useStore((s) => s.worth);
  const answers = stored?.answers || {};
  const { sub, id } = route;
  const n = Number.parseInt(id, 10);
  const some = answeredCount(answers) > 0;
  const props = { say, mode, answers };
  return (
    <Shell here="worth" stars>
      {sub === 'quiz' && n >= 1 && n <= ORDERED.length ? (
        <Quiz key={n} {...props} n={n} one={!!route.query.one} />
      ) : sub === 'result' && some ? (
        <Result {...props} />
      ) : sub === 'why' && factorById(id) ? (
        <Why {...props} factor={factorById(id)} />
      ) : sub === 'how' ? (
        <How say={say} mode={mode} some={some} />
      ) : sub === 'quiz' ? (
        <Pass to={nextOpen(answers) ?? carryOn(answers) ? `/worth/quiz/${nextOpen(answers) ?? carryOn(answers)}` : '/worth/result'} />
      ) : (
        <Pass to={some ? '/worth/result' : '/'} />
      )}
    </Shell>
  );
}

/** An address that only passes the reader on, in place of itself, so Back never lands on it. */
function Pass({ to }) {
  useEffect(() => {
    go(to, { replace: true });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

const fmt = (v) => v.toLocaleString('en-US');

// Published figures on Muslims, beside the questions they speak to. Only questions with a reliable survey have one.
const STATS = {
  prayer: [
    { v: 63, text: 'of Muslims say they pray all five daily prayers', note: 'Median across 39 countries. Pew Research Center, 2013.' },
    { v: 42, text: 'of Muslims in the United States say they pray all five', note: 'Pew Research Center, survey of U.S. Muslims, 2017.' },
  ],
  giving: [{ v: 77, text: 'of Muslims say they give zakat', note: 'Median across 39 countries. Pew Research Center, 2013.' }],
  quran: [{ v: 52, text: 'read or listen to the Quran every day in Jordan, and 15% in Bangladesh', note: 'Pew Research Center, The World’s Muslims, 2012.' }],
};
// When an answer leaves room to grow, the story that teaches it: the pyramid lesson that tells it.
const STORY = {
  sincerity: ['ikhlas', 'The two offerings', 'Two brothers bring an offering. Only one is accepted, and the reason is the heart.'],
  humility: ['humility', 'Iblis refuses to bow', 'The first refusal came from pride.'],
  gratitude: ['shukr', 'Sulayman and the ant', 'A king hears an ant, and stops to give thanks.'],
  patience: ['sabr', 'Ayyub’s patience', 'He lost almost everything, and held on.'],
  trust: ['tawakkul', 'Musa at the sea', 'The sea in front, the army behind, and his trust in God.'],
  prayer: ['salah', 'Musa in the valley of Tuwa', 'Told to establish prayer, at the fire in the valley.'],
  giving: ['zakat', 'The owners of the garden', 'They planned to keep the harvest from the poor.'],
};
const DEFAULT_STORY = ['character', 'Yusuf forgives his brothers', 'After everything they did, he chose to forgive.'];
// the points are a scale for reflection, not a count of what God writes: they follow the wording of each source
const WEIGHT = {
  dearest: '+100 on this scale, because the source names it among the deeds dearest to God.',
  loves: '+100 on this scale, because the source says God loves it.',
  pleases: '+60 on this scale, because the source praises it.',
  part: '+30 on this scale: part of the way there.',
  none: '0 on this scale: nothing added or taken away.',
  unscored: 'This answer is not scored. How it weighs is a question for a scholar, so the site gives it no number.',
  dislikes: '−60 on this scale, because the source says God does not like it.',
  forbids: '−60 on this scale, because the source forbids it.',
  hates: '−100 on this scale, because the source names it among the most hated.',
};

/** How long a quick answer shows what it counts before the next question comes. */
const QUICK_PAUSE = 800;
// a question reached from the one before or after it takes the keyboard's and a screen reader's place on the page
let moved = false;

function Quiz({ say, mode, answers, n, one }) {
  const f = ORDERED[n - 1];
  const q = asked(f, mode);
  const line = lineFor(f, answers);
  // the ten quick ones: a tap shows what it counts, and the next question comes by itself
  const quick = n <= FIRST;
  const end = quick ? FIRST : ORDERED.length;
  useTitle(`${n} of ${end}, weigh your deeds`);
  const total = scoreOf(answers);
  const shown = useCount(total);
  const [pop, setPop] = useState(null);
  const [record, setRecord] = useState(false);
  const why = useRef(null);
  const heading = useRef(null);
  const timer = useRef(0);
  const still = useReducedMotion();
  useEffect(() => {
    if (moved) {
      heading.current?.focus({ preventScroll: true });
      // the page stays and only the question changes, so a long answer's scroll goes back to the top
      heading.current?.closest('.thin-scroll')?.scrollTo(0, 0);
    }
    moved = false;
    return () => clearTimeout(timer.current);
  }, []);
  // on to the next question without an answer; with none left among these, to the score
  const on = (given) => {
    clearTimeout(timer.current);
    moved = true;
    const next = one ? null : nextOpen(given, n, end);
    go(next ? `/worth/quiz/${next}` : Object.keys(given).length ? '/worth/result' : '/');
  };
  const choose = (i) => {
    const value = line.index === i && !quick ? null : i;
    const given = { ...answers, [f.id]: value };
    const after = lineFor(f, given);
    // an answer the site does not score shows no number, not even the change from the answer before it
    setPop(after.verdict === 'unscored' ? null : { diff: after.points - line.points, key: Date.now() });
    saveWorthAnswer(f.id, value);
    if (quick) {
      clearTimeout(timer.current);
      timer.current = setTimeout(() => on(given), QUICK_PAUSE);
    } else if (value !== null) requestAnimationFrame(() => why.current?.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' }));
  };
  const lines = ORDERED.map((x) => ({ f: x, l: lineFor(x, answers) })).filter((x) => x.l.index !== null);
  const verse = f.sources.find((s) => s.ref) || f.sources[0];
  // the shown source already carries its own name: the line under it names only the others
  const others = f.sources.filter((s) => s !== verse).map(sourceName).filter(Boolean);
  const counted = line.index === null ? '' : line.verdict === 'unscored' ? say(line.say) : `${signed(line.points)}, ${say(verdictText(line.say, mode))}`;
  return (
    <>
      <div className="mt-2 flex items-baseline justify-between gap-3">
        <p className="font-body text-[1.05rem] italic text-gold/85">
          {n} of {end}
        </p>
        <p className="relative font-body text-[1rem] text-ivory/65">
          Your score{' '}
          <span className="font-display text-[1.5rem] font-semibold text-gold-hi" data-testid="worth-score">
            {fmt(shown)}
          </span>
          {pop && (
            <motion.span key={pop.key} className={`absolute -top-5 right-0 font-display text-[1.1rem] font-semibold ${tone(pop.diff)}`} data-testid="worth-pop" initial={{ opacity: 1, y: 0 }} animate={{ opacity: 0, y: -18 }} transition={{ duration: 1.1 }} aria-hidden="true">
              {signed(pop.diff)}
            </motion.span>
          )}
        </p>
      </div>
      <div className="mt-2 flex gap-[3px]" aria-hidden="true">
        {ORDERED.slice(0, end).map((x, i) => (
          <i key={x.id} className={`h-[5px] flex-1 rounded-full ${i === n - 1 ? 'bg-gold-hi' : lineFor(x, answers).index !== null ? 'bg-gold/55' : 'bg-ivory/12'}`} />
        ))}
      </div>

      <motion.section className="mt-5" id={`q-${f.id}`} aria-labelledby="q-ask" initial={still ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease: 'easeOut' }}>
        <h1 id="q-ask" ref={heading} tabIndex={-1} className="font-display text-[1.45rem] font-semibold leading-snug text-ivory outline-none">
          {say(q.ask)}
        </h1>
        <div className="mt-4 grid gap-2" role="group" aria-labelledby="q-ask">
          {q.options.map((o, i) => {
            const picked = line.index === i;
            return (
              <button key={i} type="button" aria-pressed={picked} className={`${answer(picked, VERDICTS[o.verdict].points, line.index !== null)} ${quick ? 'min-h-[58px] text-[1.22rem]' : 'min-h-[48px] text-[1.12rem]'}`} onClick={() => choose(i)}>
                {say(o.text)}
              </button>
            );
          })}
        </div>

        {/* a quick answer says only what it counts; its reason and its verse wait with the score */}
        {quick && (
          <p role="status" className={`mt-4 min-h-[1.8rem] font-body text-[1.15rem] font-semibold ${tone(line.points)}`}>
            {counted}
          </p>
        )}
        {!quick && line.index !== null && (
          <motion.div ref={why} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className={`mt-4 grid gap-3 ${CARD}`}>
            <p className={`font-body text-[1.15rem] font-semibold ${tone(line.points)}`}>{counted}</p>
            <p className={BODY}>{say(f.why)}</p>
            {verse && <Source say={say} source={verse} shown />}
            {others.length > 0 && <p className="font-body text-[0.98rem] italic text-ivory/60">Also: {others.join(' · ')}</p>}
            <p className={QUIET}>{say(WEIGHT[q.options[line.index].verdict])}</p>
            {(STATS[f.id] || []).map((s) => (
              <div key={s.text} className="rounded-xl bg-black/30 p-3">
                <p className="font-body text-[1.05rem] text-ivory">
                  <b className="font-display text-[1.25rem] text-gold-hi">{s.v}%</b> {s.text}
                </p>
                <div className="mt-2 h-[6px] rounded-full bg-ivory/10">
                  <motion.div className="h-full rounded-full bg-gold/70" initial={{ width: 0 }} animate={{ width: `${s.v}%` }} transition={{ duration: still ? 0 : 0.9 }} />
                </div>
                <p className="mt-1 font-body text-[0.92rem] italic text-ivory/55">{s.note}</p>
              </div>
            ))}
            {f.facts?.length > 0 && (
              <div className="rounded-xl border border-gold/35 bg-gold/[0.07] p-3" role="note" aria-label="Did you know?">
                <p className="font-display text-[1rem] font-semibold tracking-[0.04em] text-gold-hi">Did you know?</p>
                <div className="grid gap-2">
                  {f.facts.map((s) => (
                    <Source key={s.ref || s.hadith} say={say} source={s} shown />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </motion.section>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          className="hud-btn"
          onClick={() => {
            clearTimeout(timer.current);
            moved = true;
            go(one ? '/worth/result' : n > 1 ? `/worth/quiz/${n - 1}` : '/');
          }}
        >
          <Icon name="back" className="h-4 w-4" />
          Back
        </button>
        <button type="button" className={line.index === null || quick ? 'hud-btn' : 'btn-gold'} onClick={() => on(answers)}>
          {line.index === null ? 'Skip' : one || nextOpen(answers, n, end) === null ? 'See your score' : 'Next'}
        </button>
      </div>

      {quick && n === 1 && <p className={`mt-6 ${QUIET}`}>Your answers stay on this device.</p>}
      {!quick && (
      <section className={`mt-6 ${CARD}`} aria-label="The record">
        <button type="button" className="flex min-h-[44px] w-full items-center justify-between gap-3 text-left font-body text-[1.05rem] text-ivory/80" aria-expanded={record} onClick={() => setRecord(!record)}>
          <span>{lines.length ? `${lines.length} answered so far` : 'Nothing counted yet'}</span>
          <span className="font-semibold text-gold-hi underline decoration-gold/40 underline-offset-4">{record ? 'Hide' : 'The record'}</span>
        </button>
        {record && (
          <ul className="mt-1 divide-y divide-gold/15">
            {lines.map(({ f: x, l }) => (
              <li key={x.id} className="flex justify-between gap-3 py-1.5 font-body text-[1.02rem] text-ivory/85">
                <span>{say(x.label)}</span>
                <span className={tone(l.points)}>{l.verdict === 'unscored' ? 'not scored' : signed(l.points)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
      )}
    </>
  );
}

function Result({ say, mode, answers }) {
  const r = appraise(answers);
  const total = scoreOf(answers);
  const shown = useCount(total, 0);
  const done = r.counts.answered;
  const left = ORDERED.length - done;
  // only the quick ten so far: a basic score, and it says so
  const basic = !ORDERED.slice(FIRST).some((f) => lineFor(f, answers).index !== null);
  const name = basic ? 'basic score' : 'reflection score';
  useTitle(`Your ${name}`);
  // the score is kept on Progress, so its tab is there from now on
  useEffect(() => markFound('progress'), []);
  const low = ORDERED.find((f) => {
    const l = lineFor(f, answers);
    return l.index !== null && l.points <= 30;
  });
  const st = (low && STORY[low.id]) || DEFAULT_STORY;
  const [sure, setSure] = useState(false);
  const [each, setEach] = useState(false);
  const rows = [
    [r.counts.loved, say('Deeds the sources say God loves'), 1],
    [r.counts.pleased, 'Deeds the sources praise', 1],
    [r.counts.disliked, 'Deeds the sources warn against', -1],
    // none of the quick ten asks about one of these
    !basic && [r.counts.hated, 'Deeds the sources call most hated', -1],
  ].filter(Boolean);
  const lines = ORDERED.map((f) => ({ f, l: lineFor(f, answers) })).filter((x) => x.l.index !== null);
  return (
    <div className="text-center">
      <p className="mt-3 font-body text-[1.05rem] italic text-gold/85">
        {basic ? (done === FIRST ? 'From ten quick questions' : `From ${done} of the ${FIRST} quick questions`) : left ? `So far: ${done} of ${ORDERED.length} answered` : 'Every question counted'}
      </p>
      <h1 className="font-display text-[clamp(3.2rem,16vw,4.6rem)] font-semibold leading-none text-gold-hi">
        <span className="sr-only">Your {name}: </span>
        {fmt(shown)}
      </h1>
      <p className={QUIET}>your {name}, from your own answers</p>
      {left > 0 && (
        <div className="mt-4">
          {basic && <p className={`mx-auto mb-3 max-w-[34ch] ${BODY}`}>A small look, not the whole picture.</p>}
          <button type="button" className="btn-poster glow" onClick={() => go(`/worth/quiz/${carryOn(answers)}`)}>
            Carry on: {left} more
            <Icon name="arrow" className="poster-arrow h-[18px] w-[18px]" />
          </button>
          {basic && <p className={`mx-auto mt-3 max-w-[36ch] ${QUIET}`}>From here, each answer shows the verse or sahih saying it stands on.</p>}
        </div>
      )}
      <div className="mt-6 grid grid-cols-2 gap-2 text-left">
        {rows.map(([v, label, s]) => (
          <div key={label} className={`${CARD} last:odd:col-span-2`}>
            <b className={`block font-display text-[1.6rem] ${s > 0 ? 'text-[#9fd89a]' : 'text-[#ff9a85]'}`}>{v}</b>
            <span className="font-body text-[1rem] leading-snug text-ivory/75">{label}</span>
          </div>
        ))}
      </div>
      {/* every answer given, each one tap from its reason, its source and a way to change it */}
      <section className={`mt-2 text-left ${CARD}`} aria-label="Your answers">
        <button type="button" className="flex min-h-[44px] w-full items-center justify-between gap-3 text-left font-body text-[1.1rem] font-semibold text-gold-hi" aria-expanded={each} onClick={() => setEach(!each)}>
          See each answer, and why
          <Icon name="chevron" className={`h-5 w-5 shrink-0 transition-transform ${each ? 'rotate-180' : ''}`} />
        </button>
        {each && (
          <ul className="mt-1 divide-y divide-gold/15">
            {lines.map(({ f, l }) => (
              <li key={f.id}>
                <a href={`#/worth/why/${f.id}`} onClick={(e) => { e.preventDefault(); go(`/worth/why/${f.id}`); }} className="flex min-h-[48px] items-center justify-between gap-3 font-body text-[1.08rem] text-ivory/85 hover:text-gold-hi">
                  <span>{say(f.label)}</span>
                  <span className={`shrink-0 ${tone(l.points)}`}>{l.verdict === 'unscored' ? 'not scored' : signed(l.points)}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
      <p className={`mx-auto mt-5 max-w-[40ch] ${QUIET}`}>{say('These points are a mirror to reflect with, not a count of your deeds or your rank with God. Only He knows what any deed is worth, and He multiplies for whom He wills. (Quran 2:261, 53:32)')}</p>
      <section className={`mt-5 text-left ${CARD}`} aria-label="A story for you">
        <p className="font-body text-[0.98rem] italic text-gold/85">A story for you</p>
        <h2 className={H2}>{st[1]}</h2>
        <p className={`mt-1 ${BODY}`}>{say(st[2])}</p>
        <Link to={`/unit/${st[0]}`}>Open its lesson</Link>
      </section>
      {/* the ways on. Never the two abodes: nothing may link a score to Paradise or the Fire (CLAUDE.md) */}
      <section className="mt-7 text-left" aria-labelledby="ways-on">
        <h2 id="ways-on" className={H2}>Where to next</h2>
        <Doors ids={['stories', 'timeline', 'pyramid', 'progress']} className="mt-3" />
      </section>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <Link to="/worth/how">How it is counted</Link>
        <button
          type="button"
          className="hud-btn"
          onClick={() => {
            if (!sure) return setSure(true);
            clearWorth();
            return go('/');
          }}
        >
          {sure ? 'Tap again to delete my answers' : 'Start over'}
        </button>
      </div>
      <Disclaimer view={mode} />
    </div>
  );
}

function Why({ say, mode, answers, factor }) {
  const q = asked(factor, mode);
  const line = lineFor(factor, answers);
  useTitle(factor.label);
  const answered = answeredCount(answers) > 0;
  return (
    <>
      <button type="button" className="hud-btn mt-1 self-start" onClick={() => go(answered ? '/worth/result' : '/')}>
        <Icon name="back" className="h-4 w-4" />
        Back
      </button>
      <h1 className={`mt-3 ${H1}`}>{say(factor.label)}</h1>
      {mode === 'curious' && <p className={`mt-2 ${QUIET}`}>Why, in Islam:</p>}
      <p className={`mt-2 ${BODY}`}>{say(factor.why)}</p>

      <section className={`mt-3 ${CARD}`} aria-label="How it is scored">
        <p className="font-body text-[1.02rem] italic text-gold/85">{say(q.ask)}</p>
        <ul className="mt-1 divide-y divide-gold/15">
          {q.options.map((o, i) => {
            const v = VERDICTS[o.verdict];
            return (
              <li key={i} className={`flex items-baseline justify-between gap-3 py-2 ${line.index === i ? 'font-semibold' : ''}`}>
                <span>
                  <span className="block font-body text-[1.1rem] leading-snug text-ivory">{say(o.text)}</span>
                  <span className={`block font-body text-[0.98rem] italic ${tone(v.points)}`}>
                    {say(verdictText(o.say || v.say, mode))}
                    {line.index === i ? ' (your answer)' : ''}
                  </span>
                </span>
                <span className={`shrink-0 font-body text-[1.1rem] ${tone(v.points)}`}>{signed(v.points)}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={`mt-3 grid gap-3 ${CARD}`} aria-label="The sources">
        {factor.sources.map((s) => (
          <Source key={s.ref ? `${s.ref}:${s.ar}` : s.hadith} say={say} source={s} shown />
        ))}
      </section>

      <button type="button" className="btn-gold mt-4 self-start" onClick={() => go(`/worth/quiz/${ORDERED.findIndex((x) => x.id === factor.id) + 1}${answered ? '?one=1' : ''}`)}>
        {line.index === null ? 'Answer this' : 'Change my answer'}
      </button>
    </>
  );
}

function How({ say, mode, some }) {
  useTitle('How it is counted');
  return (
    <>
      <button type="button" className="hud-btn mt-1 self-start" onClick={() => go(some ? '/worth/result' : '/')}>
        <Icon name="back" className="h-4 w-4" />
        Back
      </button>
      <h1 className={`mt-3 ${H1}`}>How it is counted</h1>
      <p className={`mt-2 ${BODY}`}>
        {say('Each answer adds where a verse or sahih saying says God loves, praises or is pleased with it. It takes away only where one says He dislikes, hates, does not like or forbids it. Nothing is counted for a question you skip.')}
      </p>
      <ul className={`mt-3 divide-y divide-gold/15 ${CARD}`}>
        {Object.entries(VERDICTS).map(([id, v]) => (
          <li key={id} className="flex justify-between gap-3 py-2 font-body text-[1.1rem] text-ivory">
            <span>{say(verdictText(v.say, mode))}</span>
            <span className={tone(v.points)}>{id === 'unscored' ? 'no number' : signed(v.points)}</span>
          </li>
        ))}
      </ul>
      <p className={`mt-3 ${BODY}`}>{say('The numbers are this site’s own, to make the count visible. They are not from the Quran or the Prophet ﷺ, and a scholar has not reviewed them yet.')}</p>
      <Disclaimer view={mode} />
    </>
  );
}

/** An answer's button: once chosen it takes the colour of what it counts, and the others step back. */
const answer = (on, points, done) =>
  `rounded-xl border px-4 py-2 text-left font-body leading-snug transition-colors ${
    on
      ? points > 0
        ? 'border-[#9fd89a] bg-[#3f6b2a]/35 text-ivory'
        : points < 0
          ? 'border-[#ff9a85] bg-blood/35 text-ivory'
          : 'border-gold-hi bg-gold/20 text-ivory'
      : `bg-black/30 hover:border-gold-hi ${done ? 'border-gold/20 text-ivory/65' : 'border-gold/30 text-ivory/85'}`
  }`;

function Link({ to, label, children }) {
  return (
    <a
      className={LINK}
      href={`#${to}`}
      aria-label={label}
      onClick={(e) => {
        e.preventDefault();
        go(to);
      }}
    >
      {children}
    </a>
  );
}

/**
 * One verse or saying, from ayahs.json or hadith.json and nowhere else: `{ ref, ar, en }` (a word range and its
 * English for part of a verse) or `{ hadith }`. Folded behind its reference unless `shown`; a saying given `more`
 * shows its words at once and folds the story around it.
 */
/** A source's short name, as its caption gives it: "Quran 4:103" or "Sahih al-Bukhari 5027". */
const sourceName = (s) => (s.ref ? `Quran ${s.ref}` : s.hadith && hadithData[s.hadith] ? `${hadithData[s.hadith].collection} ${hadithData[s.hadith].number}` : '');

function Source({ say, source, shown = false, more }) {
  const [open, setOpen] = useState(shown);
  const a = source.ref ? ayahs[source.ref] : null;
  const h = source.hadith ? hadithData[source.hadith] : null;
  if (!a && !h) return null;
  const name = a ? `Quran ${source.ref}, ${a.surah}` : `${h.collection} ${h.number}`;
  return (
    <figure>
      {more && h && !open && <blockquote className="mt-2 font-body text-[1.2rem] leading-snug text-ivory">“{say(h.en)}”</blockquote>}
      {open && a && (
        <div className="mt-2">
          <p lang="ar" dir="rtl" className="quran text-[1.5rem] leading-[1.9] text-ivory">
            {arabicWords(source.ref, source.ar)}
          </p>
          <p className="mt-1 font-body text-[1.06rem] leading-snug text-ivory/85">{source.en || a.en}</p>
        </div>
      )}
      {open && h && (
        <div className="mt-2">
          {h.context && <p className="font-body text-[1.04rem] leading-snug text-ivory/70">{h.context}</p>}
          <blockquote className="mt-1 font-body text-[1.1rem] leading-snug text-ivory">“{h.en}”</blockquote>
          <p className="mt-1 font-body text-[0.98rem] italic text-ivory/60">
            Narrated by {h.narrator}
            {h.also ? `. Also in ${h.also}` : ''}
            {h.gradedBy ? `. Graded sahih by ${h.gradedBy}` : ''}
          </p>
        </div>
      )}
      <figcaption className="flex flex-wrap items-center justify-between gap-x-3">
        <span className="font-body text-[0.98rem] italic text-ivory/60">
          {name}
        </span>
        {!shown && (
          <button type="button" className={LINK} aria-expanded={open} aria-label={`${open ? 'Hide' : more || 'Read'}: ${name}`} onClick={() => setOpen(!open)}>
            {open ? 'Hide' : more || (a ? 'Read the verse' : 'Read the saying')}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
