import { useEffect, useRef, useState } from 'react';
import { animate, motion, useReducedMotion } from 'motion/react';
import ayahs from '../data/ayahs.json';
import hadithData from '../data/hadith.json';
import { clearWorth, saveWorthAnswer, useStore } from '../lib/store.js';
import { useMode } from '../lib/words.js';
import { go } from '../lib/router.js';
import { arabicWords } from '../lib/story.js';
import { useTitle } from '../lib/title.js';
import { VERDICTS, answeredCount, appraise, asked, factorById, factorsIn, lineFor, signed, verdictText } from '../lib/worth.js';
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
 * #/worth, "A mirror for your deeds": thirty quick questions, one at a time, each weighed by a verse or a sahih
 * saying, with a reflection score that moves as you answer. Character first, worded for anyone; then the heart and
 * worship. At the end, what the answers come to, and a story to carry.
 *
 * #/worth, #/worth/quiz/<n> (question n of 30), #/worth/result, #/worth/why/<question>, #/worth/how.
 * Answers stay on this device.
 */
export default function Worth({ route }) {
  const { mode, say } = useMode();
  const stored = useStore((s) => s.worth);
  const answers = stored?.answers || {};
  const { sub, id } = route;
  const n = Number.parseInt(id, 10);
  const props = { say, mode, answers };
  return (
    <Shell here="worth" stars>
      {sub === 'quiz' && n >= 1 && n <= ORDERED.length ? (
        <Quiz {...props} n={n} />
      ) : sub === 'quiz' ? (
        <Quiz {...props} n={firstOpen(answers)} />
      ) : sub === 'result' && answeredCount(answers) > 0 ? (
        <Result {...props} />
      ) : sub === 'why' && factorById(id) ? (
        <Why {...props} factor={factorById(id)} />
      ) : sub === 'how' ? (
        <How say={say} mode={mode} />
      ) : (
        <Landing {...props} />
      )}
    </Shell>
  );
}

// the questions in the order they are asked: how you are with people first, then the heart and worship
const SECTION_ORDER = ['character', 'people', 'heart', 'worship'];
const ORDERED = SECTION_ORDER.flatMap((s) => factorsIn(s));
const firstOpen = (answers) => Math.max(1, ORDERED.findIndex((f) => lineFor(f, answers).index === null) + 1);
const scoreOf = (answers) => ORDERED.reduce((t, f) => t + lineFor(f, answers).points, 0);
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

function Landing({ say, answers }) {
  useTitle('A mirror for your deeds');
  const done = answeredCount(answers);
  return (
    <div className="flex min-h-[60svh] flex-col justify-center">
      <h1 className="mt-3 font-display text-[clamp(2.2rem,10vw,3.2rem)] font-semibold leading-[1.02] text-gold-hi">A mirror for your deeds</h1>
      <p className={`mt-3 max-w-[34ch] ${BODY}`}>{say('Not your money or your looks. Thirty quick questions, each one weighed by a verse or a sahih saying. A score to reflect on: only God knows what any deed is worth.')}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" className="btn-gold" onClick={() => go(`/worth/quiz/${done ? firstOpen(answers) : 1}`)}>
          {done ? `Carry on: ${done} of ${ORDERED.length} answered` : 'Begin'}
        </button>
        {done > 0 && (
          <button type="button" className="hud-btn" onClick={() => go('/worth/result')}>
            See where you are
          </button>
        )}
      </div>
      <p className={`mt-4 max-w-[34ch] ${QUIET}`}>{say("About three minutes. Your answers stay on this device. An estimate from your own words, never God's verdict.")}</p>
      <Link to="/worth/how">How it is counted</Link>
    </div>
  );
}

function Quiz({ say, mode, answers, n }) {
  const f = ORDERED[n - 1];
  const q = asked(f, mode);
  const line = lineFor(f, answers);
  useTitle(`${n} of ${ORDERED.length}, a mirror for your deeds`);
  const total = scoreOf(answers);
  const shown = useCount(total);
  const [pop, setPop] = useState(null);
  const [record, setRecord] = useState(false);
  const why = useRef(null);
  const still = useReducedMotion();
  const choose = (i) => {
    const value = line.index === i ? null : i;
    const after = lineFor(f, { ...answers, [f.id]: value });
    // an answer the site does not score shows no number, not even the change from the answer before it
    setPop(after.verdict === 'unscored' ? null : { diff: after.points - line.points, key: Date.now() });
    saveWorthAnswer(f.id, value);
    if (value !== null) requestAnimationFrame(() => why.current?.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' }));
  };
  const to = (k) => go(k > ORDERED.length ? '/worth/result' : `/worth/quiz/${k}`);
  const lines = ORDERED.map((x) => ({ f: x, l: lineFor(x, answers) })).filter((x) => x.l.index !== null);
  const verse = f.sources.find((s) => s.ref) || f.sources[0];
  // the shown source already carries its own name: the line under it names only the others
  const others = f.sources.filter((s) => s !== verse).map(sourceName).filter(Boolean);
  return (
    <>
      <div className="mt-2 flex items-baseline justify-between gap-3">
        <p className="font-body text-[1.05rem] italic text-gold/85">
          {n} of {ORDERED.length}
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
        {ORDERED.map((x, i) => (
          <i key={x.id} className={`h-[5px] flex-1 rounded-full ${i === n - 1 ? 'bg-gold-hi' : lineFor(x, answers).index !== null ? 'bg-gold/55' : 'bg-ivory/12'}`} />
        ))}
      </div>

      <section className="mt-5" id={`q-${f.id}`} aria-labelledby="q-ask">
        <h1 id="q-ask" className="font-display text-[1.45rem] font-semibold leading-snug text-ivory">
          {say(q.ask)}
        </h1>
        <div className="mt-4 grid gap-2" role="group" aria-labelledby="q-ask">
          {q.options.map((o, i) => {
            const on = line.index === i;
            return (
              <button key={i} type="button" aria-pressed={on} className={answer(on, VERDICTS[o.verdict].points, line.index !== null)} onClick={() => choose(i)}>
                {say(o.text)}
              </button>
            );
          })}
        </div>

        {line.index !== null && (
          <motion.div ref={why} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className={`mt-4 grid gap-3 ${CARD}`}>
            <p className={`font-body text-[1.15rem] font-semibold ${tone(line.points)}`}>
              {line.verdict === 'unscored' ? say(line.say) : `${signed(line.points)}, ${say(verdictText(line.say, mode))}`}
            </p>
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
      </section>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button type="button" className="hud-btn" onClick={() => (n > 1 ? to(n - 1) : go('/worth'))}>
          <Icon name="back" className="h-4 w-4" />
          Back
        </button>
        <button type="button" className={line.index === null ? 'hud-btn' : 'btn-gold'} onClick={() => to(n + 1)}>
          {n === ORDERED.length ? 'See where you are' : line.index === null ? 'Skip' : 'Next'}
        </button>
      </div>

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
    </>
  );
}

function Result({ say, answers }) {
  useTitle('Your reflection score');
  const r = appraise(answers);
  const total = scoreOf(answers);
  const shown = useCount(total, 0);
  const done = r.counts.answered;
  const low = ORDERED.find((f) => {
    const l = lineFor(f, answers);
    return l.index !== null && l.points <= 30;
  });
  const st = (low && STORY[low.id]) || DEFAULT_STORY;
  const [sure, setSure] = useState(false);
  const rows = [
    [r.counts.loved, say('Deeds the sources say God loves'), 1],
    [r.counts.pleased, 'Deeds the sources praise', 1],
    [r.counts.disliked, 'Deeds the sources warn against', -1],
    [r.counts.hated, 'Deeds the sources call most hated', -1],
  ];
  return (
    <div className="text-center">
      <p className="mt-3 font-body text-[1.05rem] italic text-gold/85">{done < ORDERED.length ? `So far: ${done} of ${ORDERED.length} answered` : 'Every question counted'}</p>
      <h1 className="font-display text-[clamp(3.2rem,16vw,4.6rem)] font-semibold leading-none text-gold-hi">
        <span className="sr-only">Your reflection score: </span>
        {fmt(shown)}
      </h1>
      <p className={QUIET}>your reflection score, from your own answers</p>
      <span className="mt-3 inline-block -rotate-3 rounded-md border-2 border-[#ff9a85]/70 px-3 py-0.5 font-display text-[1rem] font-semibold uppercase tracking-[0.12em] text-[#ff9a85]/85">Not for sale</span>
      <div className="mt-5 grid grid-cols-2 gap-2 text-left">
        {rows.map(([v, label, s]) => (
          <div key={label} className={CARD}>
            <b className={`block font-display text-[1.6rem] ${s > 0 ? 'text-[#9fd89a]' : 'text-[#ff9a85]'}`}>{v}</b>
            <span className="font-body text-[1rem] leading-snug text-ivory/75">{label}</span>
          </div>
        ))}
      </div>
      <p className={`mx-auto mt-4 max-w-[40ch] ${QUIET}`}>{say('These points are a mirror to reflect with, not a count of your deeds or your rank with God. Only He knows what any deed is worth, and He multiplies for whom He wills. (Quran 2:261, 53:32)')}</p>
      <section className={`mt-5 text-left ${CARD}`} aria-label="A story for you">
        <p className="font-body text-[0.98rem] italic text-gold/85">A story for you</p>
        <h2 className={H2}>{st[1]}</h2>
        <p className={`mt-1 ${BODY}`}>{say(st[2])}</p>
        <Link to={`/unit/${st[0]}`}>Open its lesson</Link>
      </section>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {done < ORDERED.length && (
          <button type="button" className="btn-gold" onClick={() => go(`/worth/quiz/${firstOpen(answers)}`)}>
            Answer the rest
          </button>
        )}
        <button type="button" className="hud-btn" onClick={() => go('/worth/quiz/1')}>
          Change an answer
        </button>
        <button
          type="button"
          className="hud-btn"
          onClick={() => {
            if (!sure) return setSure(true);
            clearWorth();
            go('/worth');
          }}
        >
          {sure ? 'Tap again to delete my answers' : 'Start over'}
        </button>
      </div>
      <p className="mt-3">
        <Link to="/worth/how">How it is counted</Link>
      </p>
      <Disclaimer />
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
      <button type="button" className="hud-btn mt-1 self-start" onClick={() => go(answered ? '/worth/result' : '/worth')}>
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

      <button type="button" className="btn-gold mt-4 self-start" onClick={() => go(`/worth/quiz/${ORDERED.findIndex((x) => x.id === factor.id) + 1}`)}>
        {line.index === null ? 'Answer this' : 'Change my answer'}
      </button>
    </>
  );
}

function How({ say, mode }) {
  useTitle('How it is counted');
  return (
    <>
      <button type="button" className="hud-btn mt-1 self-start" onClick={() => go('/worth')}>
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
      <Disclaimer />
    </>
  );
}

/** An answer's button: once chosen it takes the colour of what it counts, and the others step back. */
const answer = (on, points, done) =>
  `min-h-[48px] rounded-xl border px-4 py-2 text-left font-body text-[1.12rem] leading-snug transition-colors ${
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
