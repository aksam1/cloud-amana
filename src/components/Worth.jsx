import { useEffect, useRef, useState } from 'react';
import { animate, motion, useReducedMotion } from 'motion/react';
import ayahs from '../data/ayahs.json';
import hadithData from '../data/hadith.json';
import { clearWorth, saveWorthAnswer, useStore } from '../lib/store.js';
import { MODES, setMode, useMode } from '../lib/words.js';
import { go } from '../lib/router.js';
import { arabicWords } from '../lib/story.js';
import { useTitle } from '../lib/title.js';
import { WEB_SITE } from '../lib/site.js';
import { FACTORS, SECTIONS, START, VERDICTS, answeredCount, appraise, asked, factorById, factorsIn, lineFor, signed, verdictText } from '../lib/worth.js';
import { storyPicture } from '../lib/worthPicture.js';
import { Icon } from './Ornaments.jsx';
import { Disclaimer, Shell } from './Pyramid.jsx';

const H1 = 'font-display text-[1.9rem] font-semibold leading-tight text-gold-hi tiny:text-[1.55rem]';
const H2 = 'font-display text-[1.35rem] font-semibold leading-tight text-gold-hi';
const BODY = 'font-body text-[1.12rem] leading-snug text-ivory/85';
const QUIET = 'font-body text-[1.02rem] italic leading-snug text-ivory/65';
const CARD = 'rounded-2xl border border-gold/30 bg-black/30 p-4';
const LINK = 'inline-flex min-h-[44px] min-w-[44px] items-center font-body text-[1rem] font-semibold text-gold-hi underline decoration-gold/40 underline-offset-4';
// The same count in two voices: a believer is spoken to about their own worth; an exploring reader is shown what
// Islam values and where their own answers fall. Only words differ: never a point, a verse or a saying.
const VOICE = {
  muslim: {
    title: 'What are you worth to your Creator?',
    intro: 'Not your money or your looks. Count what God loves in you, and what He dislikes, each with its verse or saying.',
    estimate: 'An estimate from your own answers, never God’s verdict. Your answers stay on this device.',
    soFar: 'Your worth so far',
    finish: 'Calculate my worth',
    worth: 'You are worth',
    tally: ['God loves', 'Pleases Him', 'He dislikes', 'He hates'],
    heart: 'The count is from your words. Only God knows your heart.',
    raise: 'Change an answer, raise your worth',
    turn: 'This is today. God loves the one who turns back and starts again.',
    share: (total) => `By my own answers I counted ${total} points of what God loves. Only He truly knows. What are you worth?`,
  },
  curious: {
    title: 'What does the Quran value in a person?',
    intro: 'Not money or looks. See what the Quran and the Prophet’s sayings say God loves and dislikes, and where you stand.',
    estimate: 'A look through Islam’s eyes, from your own answers. Not a verdict on you. Your answers stay on this device.',
    soFar: 'Your count so far',
    finish: 'See my count',
    worth: 'By Islam’s measure',
    tally: ['Loved', 'Pleasing', 'Disliked', 'Hated'],
    heart: 'The count is from your words. Muslims hold that only God knows the heart.',
    raise: 'Change an answer and watch the count move',
    turn: 'The Quran says God loves the one who turns back and starts again.',
    share: (total) => `By my own answers I counted ${total} points of what the Quran says God loves. What would you count?`,
  },
};
const voice = (mode) => VOICE[mode] || VOICE.muslim;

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
 * #/worth: "What are you worth to your Creator?" Four parts of optional questions, then a total with its whole
 * receipt: what was added, what was taken away, and the verse or saying behind every line.
 *
 * #/worth, #/worth/quiz/<part>, #/worth/result, #/worth/why/<question>, #/worth/how. Answers stay on this device.
 */
export default function Worth({ route }) {
  const { mode, say } = useMode();
  const stored = useStore((s) => s.worth);
  const answers = stored?.answers || {};
  const { sub, id, query } = route;
  const some = answeredCount(answers) > 0;
  const props = { say, mode, answers };
  return (
    <Shell here="worth" stars>
      {sub === 'quiz' && SECTIONS.some((s) => s.id === id) ? (
        <Quiz {...props} section={id} focus={query?.q} />
      ) : sub === 'result' && some ? (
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

function Landing({ say, mode, answers }) {
  const done = answeredCount(answers);
  const resume = SECTIONS.find((s) => answeredCount(answers, s.id) === 0) || SECTIONS[0];
  const v = voice(mode);
  return (
    <>
      <h1 className={`mt-3 ${H1}`}>{v.title}</h1>
      <p className={`mt-2 ${BODY}`}>{say(v.intro)}</p>

      <p className="mt-4 font-body text-[1.08rem] font-semibold text-ivory" id="track">
        Choose your track
      </p>
      <div className="mt-2 grid grid-cols-2 gap-2" role="group" aria-labelledby="track">
        {Object.entries(MODES).map(([key, m]) => (
          <button key={key} type="button" aria-pressed={mode === key} className={chip(mode === key)} onClick={() => setMode(key)}>
            {m.pick}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" className="btn-gold disabled:opacity-50" disabled={!mode} onClick={() => go(`/worth/quiz/${done ? resume.id : SECTIONS[0].id}`)}>
          {done ? 'Resume' : `Begin: ${factorsIn(SECTIONS[0].id).length} quick questions`}
        </button>
        {done > 0 && (
          <button type="button" className="hud-btn" onClick={() => go('/worth/result')}>
            See my result
          </button>
        )}
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-2">
        {SECTIONS.map((s, k) => (
          <li key={s.id}>
            <button type="button" className={`h-full w-full text-left ${CARD} hover:border-gold-hi`} onClick={() => go(`/worth/quiz/${s.id}`)}>
              <span className="block font-body text-[0.98rem] italic text-gold/80">{`0${k + 1}`}</span>
              <span className="block font-display text-[1.2rem] font-semibold text-gold-hi">{s.name}</span>
              <span className="block font-body text-[1rem] leading-snug text-ivory/70">{say(s.line)}</span>
              {done > 0 && (
                <span className={`block font-body text-[0.98rem] ${answeredCount(answers, s.id) === factorsIn(s.id).length ? 'text-[#9fd89a]' : 'text-gold-hi'}`}>
                  {answeredCount(answers, s.id)} of {factorsIn(s.id).length} answered
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <p className={`mt-4 ${QUIET}`}>{say(v.estimate)}</p>
      <Link to="/worth/how">How it is counted</Link>
      <Disclaimer />
    </>
  );
}

function Quiz({ say, mode, answers, section, focus }) {
  const k = SECTIONS.findIndex((s) => s.id === section);
  const part = SECTIONS[k];
  const prev = SECTIONS[k - 1];
  const next = SECTIONS[k + 1];
  useTitle(`${part.name}, what are you worth?`);
  // "Change my answer" on a question's page comes back to that question
  useEffect(() => {
    if (focus) document.getElementById(`q-${focus}`)?.scrollIntoView({ block: 'center' });
  }, [focus]);
  const [pop, setPop] = useState(null); // the points rising off the answer just tapped
  const [open, setOpen] = useState(focus || null); // the question whose reason is shown
  const here = factorsIn(section);
  const partDone = answeredCount(answers, section) === here.length;
  const partPoints = here.reduce((n, f) => n + lineFor(f, answers).points, 0);

  const choose = (f, i, on) => {
    const value = on ? null : i;
    const diff = lineFor(f, { ...answers, [f.id]: value }).points - lineFor(f, answers).points;
    setPop({ id: f.id, i, diff, key: Date.now() });
    setOpen(on ? null : f.id);
    saveWorthAnswer(f.id, value);
  };
  // the next question in this part still waiting for an answer, or else the way on at the foot
  const onward = (from) => {
    const at = here.findIndex((f) => f.id === from);
    const waiting = [...here.slice(at + 1), ...here.slice(0, at)].find((f) => lineFor(f, answers).index === null);
    const to = document.getElementById(waiting ? `q-${waiting.id}` : 'worth-onward');
    to?.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <>
      <div className="max-sm:flex max-sm:flex-row-reverse max-sm:items-baseline max-sm:justify-between max-sm:gap-3">
        <p className="mt-2 font-body text-[1.02rem] italic text-gold/85">
          Part {k + 1} of {SECTIONS.length}
        </p>
        <h1 className={H1}>{part.name}</h1>
      </div>
      <nav className="mt-3 grid grid-cols-4 gap-1" aria-label="Parts">
        {SECTIONS.map((s) => {
          const got = answeredCount(answers, s.id);
          const all = factorsIn(s.id).length;
          return (
            <button
              key={s.id}
              type="button"
              aria-current={s.id === section ? 'step' : undefined}
              className={`min-h-[48px] rounded-lg border-b-2 px-1 font-body text-[1rem] font-semibold leading-tight ${s.id === section ? 'border-gold-hi bg-gold/10 text-gold-hi' : 'border-gold/25 text-ivory/70'}`}
              onClick={() => go(`/worth/quiz/${s.id}`)}
            >
              <span className="block">{s.name}</span>
              <span className={`block text-[0.9rem] font-normal ${got === all ? 'text-[#9fd89a]' : 'text-ivory/65'}`}>
                {got === all ? '✓ done' : `${got}/${all}`}
              </span>
            </button>
          );
        })}
      </nav>

      <Score say={say} mode={mode} answers={answers} />
      <p className={`mt-2 ${QUIET}`}>Every answer is optional. A blank adds nothing. Tap again to clear.</p>

      {here.map((f) => {
        const q = asked(f, mode);
        const line = lineFor(f, answers);
        const done = line.index !== null;
        return (
          <fieldset key={f.id} id={`q-${f.id}`} className={`mt-3 ${CARD} transition-colors ${done ? '!border-gold/70 !bg-black/45' : ''}`}>
            <legend className="sr-only">{say(q.ask)}</legend>
            <p className="font-body text-[1.2rem] font-semibold leading-snug text-ivory" aria-hidden="true">
              {say(q.ask)}
            </p>
            <div className="mt-3 grid gap-2">
              {q.options.map((o, i) => {
                const on = answers[f.id] === i;
                const points = VERDICTS[f.options[i].verdict].points;
                const risen = pop && pop.id === f.id && pop.i === i ? pop : null;
                return (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={on}
                    data-tap={on || points <= 0 ? 'off' : 'on'}
                    className={`relative ${answer(on, points, done)}`}
                    onClick={() => choose(f, i, on)}
                  >
                    {say(o.text)}
                    {risen && (
                      <span key={risen.key} aria-hidden="true" className={`worth-pop pointer-events-none absolute top-1 right-3 rounded-full border border-current bg-[#120d0a] px-3 py-0.5 font-display text-[1.15rem] font-semibold ${tone(risen.diff)}`}>
                        {signed(risen.diff)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {done && (
              <Reason say={say} mode={mode} factor={f} line={line} shown={open === f.id} onToggle={() => setOpen(open === f.id ? null : f.id)} onNext={partDone ? null : () => onward(f.id)} />
            )}
          </fieldset>
        );
      })}

      <div id="worth-onward">
        {partDone && (
          <motion.p initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} className="mt-4 text-center font-display text-[1.2rem] font-semibold text-gold-hi" role="status">
            {part.name} done: <span className={tone(partPoints)}>{signed(partPoints)}</span>
          </motion.p>
        )}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <button type="button" className="hud-btn" onClick={() => go(prev ? `/worth/quiz/${prev.id}` : '/worth')}>
            <Icon name="back" className="h-4 w-4" />
            Previous
          </button>
          <div className="flex flex-wrap items-center gap-2">
            {next && answeredCount(answers) > 0 && (
              <button type="button" className="hud-btn" onClick={() => go('/worth/result')}>
                See my worth now
              </button>
            )}
            <button type="button" className={`btn-gold ${partDone ? 'worth-ready' : ''}`} onClick={() => go(next ? `/worth/quiz/${next.id}` : '/worth/result')} disabled={!next && !answeredCount(answers)}>
              {next ? 'Save and continue' : voice(mode).finish}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/** The count so far, held at the top of the screen while the questions scroll under it. */
function Score({ say, mode, answers }) {
  const { total, counts } = appraise(answers);
  const shown = useCount(total);
  return (
    <div className="sticky top-1 z-30 mt-3 rounded-2xl border border-gold/60 bg-[#1b130b]/95 px-4 py-2 shadow-[0_10px_30px_-12px_#000] backdrop-blur">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-body text-[1.08rem] italic text-ivory/80">{voice(mode).soFar}</span>
        <span className="font-display text-[1.9rem] font-semibold leading-none text-gold-hi" aria-hidden="true" data-testid="worth-score">
          {shown.toLocaleString('en-US')}
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ivory/15" aria-hidden="true">
        <div className="h-full rounded-full bg-gradient-to-r from-[#c8913e] to-[#f7e0a3] transition-[width] duration-500" style={{ width: `${(counts.answered / FACTORS.length) * 100}%` }} />
      </div>
      <p className="mt-0.5 font-body text-[0.95rem] text-ivory/65">
        {counts.answered} of {FACTORS.length} answered
      </p>
      <p className="sr-only" role="status">
        {say(`${total.toLocaleString('en-US')} points so far`)}
      </p>
    </div>
  );
}

/** Why the answer counts as it does: one line always, the reason and its source when opened. */
function Reason({ say, mode, factor, line, shown, onToggle, onNext }) {
  return (
    <div className="mt-3 border-t border-gold/20 pt-1">
      <button type="button" className={`flex min-h-[44px] w-full items-center justify-between gap-3 text-left font-body text-[1.12rem] font-semibold ${tone(line.points)}`} aria-expanded={shown} onClick={onToggle}>
        <span>
          {signed(line.points)}, {say(verdictText(line.say, mode))}
        </span>
        <span className="shrink-0 text-[1rem] text-gold-hi underline decoration-gold/40 underline-offset-4">{shown ? 'Hide' : 'Why?'}</span>
      </button>
      {shown && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.3 }} className="overflow-hidden">
          {mode === 'curious' && <p className={QUIET}>Why, in Islam:</p>}
          <p className={BODY}>{say(factor.why)}</p>
          {line.points < 0 && <p className={`mt-1 ${QUIET}`}>This is today. You can turn it around.</p>}
          <Source say={say} source={factor.sources[0]} />
          {onNext && (
            <button type="button" className="hud-btn mt-1" onClick={onNext}>
              Next question
              <Icon name="next" className="h-4 w-4" />
            </button>
          )}
        </motion.div>
      )}
    </div>
  );
}

function Result({ say, mode, answers }) {
  const { total, sections, counts } = appraise(answers);
  const shown = useCount(total, START.points);
  const [kind, setKind] = useState(null); // which of the four counts is opened
  useTitle('Your result, what are you worth?');
  const v = voice(mode);
  const tally = [
    [v.tally[0], counts.loved, 1, ['dearest', 'loves']],
    [v.tally[1], counts.pleased, 1, ['pleases']],
    [v.tally[2], counts.disliked, -1, ['dislikes', 'forbids']],
    [v.tally[3], counts.hated, -1, ['hates']],
  ];
  const opened = tally.find(([label]) => label === kind);
  // "On the way" answers add points but sit in none of the four boxes, so they are named under them
  const onWay = sections.flatMap((s) => s.lines).filter((l) => l.verdict === 'part').length;
  const among = opened ? sections.flatMap((s) => s.lines).filter((l) => opened[3].includes(l.verdict)) : [];
  const showAll = () => {
    document.querySelectorAll('.worth-receipt details').forEach((d) => (d.open = true));
    window.print();
  };
  return (
    <div className="worth-result">
      <section className="mt-3 rounded-3xl border border-gold/60 bg-[radial-gradient(circle_at_50%_0%,#4a3414_0%,#120d0a_75%)] px-5 pb-5 pt-4 text-center">
        <p className={QUIET}>{counts.answered < FACTORS.length ? `So far: ${counts.answered} of ${FACTORS.length} answered` : 'Appraisal complete'}</p>
        <h1 className="mt-1 font-display text-gold-hi">
          <span className="block text-[1.35rem] font-semibold">{v.worth}</span>
          <span className="block text-[3.6rem] font-semibold leading-none tracking-wide" aria-hidden="true">{shown.toLocaleString('en-US')}</span>
          <span className="sr-only">{total.toLocaleString('en-US')}</span>
          <span className="block font-body text-[1.05rem] font-normal italic text-ivory/75">points, today, by your own answers</span>
        </h1>
        <p className="worth-stamp mx-auto mt-3 inline-block -rotate-3 rounded-md border-2 border-[#ff9a85] px-4 py-1 font-display text-[1.15rem] font-semibold text-[#ff9a85]">Not for sale</p>
        <ul className="worth-tally mt-4 grid grid-cols-4 gap-1">
          {tally.map(([label, n, sign]) => (
            <li key={label}>
              <button type="button" aria-expanded={kind === label} className={`h-full w-full rounded-lg border bg-black/35 px-1 py-2 transition-colors ${kind === label ? 'border-gold-hi' : 'border-gold/25 hover:border-gold-hi'}`} onClick={() => setKind(kind === label ? null : label)}>
                <span className={`block font-display text-[1.5rem] font-semibold leading-none ${n ? tone(sign) : 'text-ivory/55'}`}>{n}</span>
                <span className="block font-body text-[0.95rem] leading-tight text-ivory/75">{say(label)}</span>
              </button>
            </li>
          ))}
        </ul>
        {opened && (
          <motion.ul key={kind} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="no-print mt-2 flex flex-wrap justify-center gap-x-4">
            {among.length ? (
              among.map((l) => (
                <li key={l.factor.id}>
                  <Link to={`/worth/why/${l.factor.id}`}>{say(l.factor.label)}</Link>
                </li>
              ))
            ) : (
              <li className={QUIET}>None this time.</li>
            )}
          </motion.ul>
        )}
        {onWay > 0 && <p className={`mt-2 ${QUIET}`}>And {onWay} on the way, {signed(onWay * VERDICTS.part.points)} in all.</p>}
        {counts.answered < FACTORS.length && (
          <button type="button" className="hud-btn no-print mt-3" onClick={() => go(`/worth/quiz/${(SECTIONS.find((s) => answeredCount(answers, s.id) < factorsIn(s.id).length) || SECTIONS[0]).id}`)}>
            Answer the rest for your full count
          </button>
        )}
        <p className={`mt-3 ${QUIET}`}>{say(v.heart)}</p>
        <div className="text-left">
          <Source say={say} source={{ ref: '53:32', ar: [27, 34], en: 'So do not claim yourselves to be pure; He is most knowing of who fears Him.' }} />
        </div>
      </section>

      <Share say={say} mode={mode} total={total} counts={counts} />

      <section className="worth-receipt mt-6" aria-labelledby="receipt">
        <h2 id="receipt" className={H2}>
          Every point accounted for
        </h2>
        <div className={`mt-3 ${CARD}`}>
          <p className="flex items-baseline justify-between gap-3 font-body text-[1.14rem] text-ivory">
            <span>{START.label}</span>
            <span className={`shrink-0 font-semibold ${tone(START.points)}`}>{signed(START.points)}</span>
          </p>
          <Source say={say} source={START.source} />
        </div>
        {sections.map((s) => (
          <details key={s.id} className={`mt-2 ${CARD}`}>
            <summary className="flex min-h-[44px] cursor-pointer items-center justify-between gap-3 font-body text-[1.18rem] font-semibold text-gold-hi">
              <span>{s.name}</span>
              <span className={tone(s.points)}>{signed(s.points)}</span>
            </summary>
            <ul className="mt-1 divide-y divide-gold/15">
              {s.lines.map((l) => {
                const q = asked(l.factor, mode);
                return (
                  <li key={l.factor.id} className="py-2">
                    <p className="flex items-baseline justify-between gap-3 font-body text-[1.1rem] text-ivory">
                      <span>{say(l.factor.label)}</span>
                      <span className={`shrink-0 font-semibold ${tone(l.points)}`}>{signed(l.points)}</span>
                    </p>
                    <p className="font-body text-[1.02rem] italic leading-snug text-ivory/65">{l.index === null ? 'Not answered' : say(q.options[l.index].text)}</p>
                    <div className="flex items-center justify-between gap-3">
                      <span className={`font-body text-[1rem] ${tone(l.points)}`}>{l.index === null ? '' : say(verdictText(l.say, mode))}</span>
                      <Link to={`/worth/why/${l.factor.id}`} label={`Why? ${l.factor.label}`}>
                        Why?
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </details>
        ))}
      </section>

      <section className={`mt-5 ${CARD}`} aria-labelledby="raise">
        <h2 id="raise" className={H2}>
          {v.raise}
        </h2>
        <p className={`mt-1 ${BODY}`}>{say(v.turn)}</p>
        <Source say={say} source={{ ref: '2:222', ar: [25, 28], en: 'Indeed, Allah loves those who are constantly repentant' }} />
        <Source say={say} source={{ hadith: 'shamail-238' }} more="Read the story" />
      </section>

      <div className="no-print mt-4 flex flex-wrap gap-2">
        <button type="button" className="btn-gold" onClick={() => go(`/worth/quiz/${SECTIONS[0].id}`)}>
          Review answers
        </button>
        <button type="button" className="hud-btn" onClick={showAll}>
          Print result
        </button>
        <StartOver />
      </div>
      <Disclaimer />
    </div>
  );
}

function StartOver() {
  const [sure, setSure] = useState(false);
  return (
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
  );
}

function Share({ say, mode, total, counts }) {
  const [note, setNote] = useState('');
  const url = `${WEB_SITE}/#/worth`;
  const text = say(voice(mode).share(total.toLocaleString('en-US')));
  const share = (data) => navigator.share(data).catch(() => {});
  const copy = () =>
    navigator.clipboard?.writeText(url).then(
      () => setNote('Link copied.'),
      () => setNote(url),
    ) ?? setNote(url);
  const picture = async () => {
    const blob = await storyPicture({ total, counts, say, mode });
    if (!blob) return setNote('This browser could not make the picture.');
    const file = new File([blob], 'my-worth.png', { type: 'image/png' });
    if (navigator.canShare?.({ files: [file] })) return share({ files: [file] });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    setNote('Picture saved.');
  };
  return (
    <section className="no-print mt-3" aria-label="Share your result">
      <div className="flex flex-wrap justify-center gap-2">
        <a className="hud-btn" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">
          Share on X
        </a>
        {typeof navigator !== 'undefined' && navigator.share && (
          <button type="button" className="hud-btn" onClick={() => share({ title: 'What are you worth?', text, url })}>
            Share…
          </button>
        )}
        <button type="button" className="hud-btn" onClick={picture}>
          Story picture
        </button>
        <button type="button" className="hud-btn" onClick={copy}>
          Copy link
        </button>
      </div>
      <p role="status" className={`mt-1 break-all text-center ${QUIET}`}>
        {note}
      </p>
    </section>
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

      <button type="button" className="btn-gold mt-4 self-start" onClick={() => go(`/worth/quiz/${factor.section}?q=${factor.id}`)}>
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
        {say(`Everyone starts with ${START.points.toLocaleString('en-US')}, ${mode === 'curious' ? 'because the Quran says God honoured the children of Adam' : 'as a child of Adam God honoured'}. An answer adds where a source says He loves or is pleased with it. It takes away only where one says He dislikes, hates, does not like or forbids it.`)}
      </p>
      <ul className={`mt-3 divide-y divide-gold/15 ${CARD}`}>
        {Object.entries(VERDICTS).map(([id, v]) => (
          <li key={id} className="flex justify-between gap-3 py-2 font-body text-[1.1rem] text-ivory">
            <span>{say(verdictText(v.say, mode))}</span>
            <span className={tone(v.points)}>{signed(v.points)}</span>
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

const chip = (on) =>
  `min-h-[48px] rounded-xl border px-4 py-2 text-left font-body text-[1.12rem] leading-snug transition-colors ${on ? 'border-gold-hi bg-gold/20 text-ivory' : 'border-gold/30 bg-black/30 text-ivory/85 hover:border-gold-hi'}`;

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
