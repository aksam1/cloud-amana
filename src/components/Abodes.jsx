import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { inMode, useMode } from '../lib/words.js';
import { go } from '../lib/router.js';
import { quranLink } from '../lib/site.js';
import { ABODES, ayat, expandRef, FIRE, hadithById, PARADISE, stopById, stopName, wayBackOf } from '../lib/abodes.js';
import { Shell } from './Pyramid.jsx';
import GuideBar from './GuideBar.jsx';
import AbodesDiagram from './AbodesDiagram.jsx';
import './abodes.css';

/*
 * The two abodes (#/abodes), in two screens (the owner's design, 30 Dec 2026).
 *
 * 1. The diagram: the Throne, the seven gardens, the ground between and the seven levels of the Fire, all on one
 *    screen. Each level is a button that takes the reader down to it.
 * 2. The descent: one scroll from the Throne down through the gardens, across what lies between, and down through
 *    the Fire, ending on the way back and on mercy. The sky's colour follows the reader, a gauge on the right shows
 *    where they are, and every level opens its verses (Arabic and English) on request.
 *
 * Plan and rules: docs/ABODES-BLUEPRINT.md. Every line is plain wording from abodes.json; every verse and saying comes
 * from ayahs.json / hadith.json by reference. Nobody is ever placed on a level, and no answer, score or progress of the
 * reader's is linked to one. `?at=<stop>` opens the page at that stop of the descent.
 */

// Chapter 21, The Day of Judgment: its first and last scenes, played with ?back so it returns here.
const JUDGMENT = { from: 'earth', to: 'sovereign' };
const LINK = 'inline-flex min-h-[44px] items-center font-body text-[1.08rem] text-gold-hi/90 underline decoration-gold/40 underline-offset-4 hover:decoration-gold-hi';
const FOLD = 'inline-flex min-h-[44px] items-center font-body text-[1rem] font-semibold not-italic text-gold-hi/90 underline decoration-gold/40 underline-offset-4 hover:decoration-gold-hi';
const named = (refs) => (refs.length > 1 ? `${refs.slice(0, -1).join(', ')} and ${refs[refs.length - 1]}` : refs[0]);
const mixAt = (a, b, k) => `color-mix(in oklab, ${a} ${Math.round((1 - k) * 100)}%, ${b})`;

/** Every stop of the descent, top to bottom, with the sky's colours there and its mark on the gauge. */
export function descent(mode) {
  const stops = [{ id: 'throne', kind: 'g', label: 'Above the gardens', top: '#5b6a45', bottom: '#2f4a33' }];
  stops.push({ id: 'gardens', kind: 'g', label: 'The gardens', top: '#3c5a3a', bottom: '#24402c' });
  PARADISE.forEach((l, i) => {
    stops.push({ id: l.id, kind: 'g', label: `${stopName(stopById[l.id], mode)}, garden ${i + 1} of 7`, top: mixAt('#4a6b3c', '#26404a', i / 6), bottom: mixAt('#2b4a30', '#1b2b3a', i / 6) });
  });
  stops.push({ id: 'between', kind: 'b', label: 'Between the two', top: '#24263f', bottom: '#1a1a2c' });
  ABODES.between.items.forEach((b) => stops.push({ id: b.id, kind: 'b', label: b.title, top: '#22233a', bottom: '#191726' }));
  stops.push({ id: 'fire', kind: 'f', label: 'The Fire', top: '#2a1616', bottom: '#1e0f0d' });
  FIRE.forEach((l, i) => {
    stops.push({ id: l.id, kind: 'f', label: `${stopName(stopById[l.id], mode)}, level ${i + 1} of 7`, top: mixAt('#2c1512', '#160707', i / 6), bottom: mixAt('#3a1a10', '#2a0a05', i / 6) });
  });
  stops.push({ id: 'end', kind: 'g', label: 'The way back', top: '#1d2a3a', bottom: '#3a3420' });
  return stops.map((s, n) => ({ ...s, n }));
}

export default function Abodes({ at }) {
  const { mode } = useMode();
  const say = (t) => inMode(t, mode);
  const still = useReducedMotion();
  const stops = useMemo(() => descent(mode), [mode]);
  const nOf = useMemo(() => Object.fromEntries(stops.map((s) => [s.id, s.n])), [stops]);
  const [here, setHere] = useState(-1); // the stop in the middle of the screen; -1 while the diagram shows
  const page = useRef(null);

  const toStop = (id, smooth = !still) => {
    const el = document.getElementById(`ab-${id}`);
    if (!el) return;
    el.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'auto' });
    // the heading takes the keyboard, so a screen reader starts reading there
    el.querySelector('h2, h3')?.focus({ preventScroll: true });
  };
  const toTop = () => {
    page.current?.closest('.thin-scroll')?.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    page.current?.querySelector('h1')?.focus({ preventScroll: true });
  };

  // ?at=… (and Back to such an address) lands on that stop of the descent
  useEffect(() => {
    if (!at) return undefined;
    const id = at === 'paradise' ? 'gardens' : at;
    const t = setTimeout(() => toStop(id, false), 60);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at]);

  // which stop is in the middle of the screen: it sets the sky, the gauge and the name at the top
  useEffect(() => {
    const root = page.current;
    if (!root) return undefined;
    const blocks = [...root.querySelectorAll('[data-stop]')];
    const first = root.querySelector('#ab-first');
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          setHere(en.target === first ? -1 : +en.target.dataset.stop);
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    blocks.forEach((b) => io.observe(b));
    if (first) io.observe(first);
    // a block fades in as it comes up from below
    const rise = new IntersectionObserver((entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add('in')), { rootMargin: '0px 0px -12% 0px' });
    blocks.forEach((b) => rise.observe(b));
    return () => {
      io.disconnect();
      rise.disconnect();
    };
  }, [stops]);

  const stop = stops[here];
  const sky = stop ? { '--top': stop.top, '--bottom': stop.bottom } : undefined;
  let groupWas = '';

  return (
    <Shell stars here="abodes">
      <div ref={page} className={`ab-page ${stop ? 'deep' : ''}`} style={sky}>
        <div className="ab-sky" aria-hidden="true" />
        <Motes kind={stop?.kind} on={!!stop && !still} />

        {/* where the reader is on the way down: a gauge at the right edge and the level's name at the top */}
        <div className={`ab-gauge ${stop ? 'on' : ''}`} aria-hidden="true">
          {stops.map((s) => {
            const gap = groupWas && groupWas !== s.kind;
            groupWas = s.kind;
            return (
              <span key={s.id} className="ab-mark">
                {gap && <i className="gap" />}
                <i className={`${s.kind} ${s.n === here ? 'on' : ''}`} />
              </span>
            );
          })}
        </div>
        <div className={`ab-where ${stop ? 'on' : ''}`} aria-hidden="true">
          <div>{stop && <b>{stop.label}</b>}</div>
        </div>

        {/* ── Screen 1: the diagram ───────────────────────── */}
        <section id="ab-first" className="ab-first">
          <h1 className="ab-title" tabIndex={-1}>
            {ABODES.title}
          </h1>
          <p className="ab-sub">{say(ABODES.sub)}</p>
          <AbodesDiagram mode={mode} say={say} onPick={toStop} />
          <p className="ab-note">
            {say(ABODES.throne.note.line)} <span className="whitespace-nowrap">(Quran {ABODES.throne.note.ref})</span>
          </p>
          <button type="button" className="ab-begin" onClick={() => toStop('throne')}>
            Begin the descent
            <span aria-hidden="true" />
          </button>
          <p className="ab-hint">or tap any level to go straight to it</p>
          {/* the guide's next step waits under the diagram, so the diagram is the first thing seen */}
          <GuideBar className="mt-8 w-full text-left" />
        </section>

        {/* ── Screen 2: the descent ───────────────────────── */}
        <div className="ab-list">
          <section className="ab-throne" id="ab-throne" data-stop={nOf.throne}>
            <Canopy />
            <h2 tabIndex={-1}>{say(ABODES.throne.label)}</h2>
            <p className="ab-line">{say(ABODES.throne.line)}</p>
            <p className="ab-mercy-open">
              {say(ABODES.opening.line)} <span className="whitespace-nowrap">(Quran {ABODES.opening.ref})</span>
            </p>
            <Sources parts={[ABODES.throne, { refs: [ABODES.opening.ref] }]} />
          </section>

          <Band id="gardens" n={nOf.gardens} title={ABODES.paradise.title} line="Seven names the Quran gives Paradise, from the highest down." />
          {PARADISE.map((l, i) => (
            <Level key={l.id} l={l} n={nOf[l.id]} i={i} side="paradise" mode={mode} say={say} />
          ))}

          <Band id="between" n={nOf.between} title={ABODES.between.title} line="What the Quran places between the Garden and the Fire." tone="b" />
          {ABODES.between.items.map((b, i) => (
            <section key={b.id} id={`ab-${b.id}`} className="ab-lv" data-stop={nOf[b.id]} style={{ '--accent': '#d9c7ff' }}>
              <Strip kind="b" i={i} />
              <h3 tabIndex={-1}>{b.title}</h3>
              <p className="ab-dd mt-3">{say(b.line)}</p>
              <Sources parts={[b]} />
            </section>
          ))}

          <Band id="fire" n={nOf.fire} title={ABODES.fire.title} line="Seven names the Quran gives it, down to the lowest depth." tone="f" />
          {FIRE.map((l, i) => (
            <Level key={l.id} l={l} n={nOf[l.id]} i={i} side="fire" mode={mode} say={say} />
          ))}

          <section className="ab-end" id="ab-end" data-stop={nOf.end}>
            <h2 tabIndex={-1}>{say(ABODES.fire.wayBack.line)}</h2>
            <p className="ab-line">{say(ABODES.paradise.mercy.line)}</p>
            <Sources parts={[ABODES.fire.wayBack, ABODES.paradise.mercy]} />
            <p className="ab-order">{ABODES.orderNote}</p>
            <p className="ab-closing">{say(ABODES.closing)}</p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6">
              <button type="button" className={LINK} onClick={() => go(`/scene/${JUDGMENT.from}?back=${encodeURIComponent('/abodes')}&until=${JUDGMENT.to}`)}>
                Watch the Day of Judgment
              </button>
              <button type="button" className={LINK} onClick={() => go('/unit/lastday')}>
                Belief in the Last Day
              </button>
              <button type="button" className={LINK} onClick={() => go('/map?at=judgment')}>
                The map
              </button>
              <button type="button" className={LINK} onClick={toTop}>
                Back to the diagram
              </button>
            </div>
          </section>
        </div>
      </div>
    </Shell>
  );
}

function Band({ id, n, title, line, tone = 'g' }) {
  return (
    <section className={`ab-band ab-band-${tone}`} id={`ab-${id}`} data-stop={n}>
      <h2 tabIndex={-1}>{title}</h2>
      <p>{line}</p>
    </section>
  );
}

function Level({ l, n, i, side, mode, say }) {
  const paradise = side === 'paradise';
  const curious = mode === 'curious';
  const way = paradise ? null : wayBackOf(l);
  const title = curious ? l.en.split(',')[0] : l.name;
  const under = curious ? l.name : l.en;
  return (
    <section id={`ab-${l.id}`} className="ab-lv" data-stop={n} style={{ '--accent': paradise ? '#bfe3a8' : '#ff9f73' }}>
      <Strip kind={paradise ? 'g' : 'f'} i={i} />
      <div className="ab-n">
        {paradise ? 'Garden' : 'Level'} {i + 1} of 7
      </div>
      {/* someone exploring reads the meaning first, with the Quran's name beneath it */}
      <h3 tabIndex={-1}>{title}</h3>
      {under !== title && <p className="ab-en">{under}</p>}
      <p className="ab-named">Named in Quran {named(l.named)}</p>
      <dl>
        <div>
          <dt>{paradise ? 'Who it is for' : 'What leads there'}</dt>
          <dd className="ab-dd">{say(l.leads.line)}</dd>
        </div>
        <div>
          <dt>What the Quran says of it</dt>
          <dd className="ab-dd">{say(l.says.line)}</dd>
        </div>
        {way && (
          <div className="ab-way">
            <dt>The way back</dt>
            <dd className="ab-dd">{say(way.line)}</dd>
          </div>
        )}
      </dl>
      <Sources parts={[{ refs: l.named }, l.leads, l.says, way].filter(Boolean)} />
    </section>
  );
}

// ── "Read the sources": a level's verses and sayings, folded until asked for ──

function Sources({ parts }) {
  const [open, setOpen] = useState(false);
  // a verse that a longer passage on the same level already holds is shown once, in the passage
  const all = [...new Set(parts.flatMap((p) => p.refs || []))];
  const refs = all.filter((r) => !all.some((o) => o !== r && expandRef(r).every((a) => expandRef(o).includes(a))));
  const hs = [...new Set(parts.flatMap((p) => p.hadith || []))];
  const n = refs.length + hs.length;
  if (!n) return null;
  return (
    <div className="ab-src-wrap">
      <button type="button" className="ab-open" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Fold the sources' : `Read the ${n === 1 ? 'source' : `${n} sources`}`}
      </button>
      {open && (
        <div className="ab-src">
          {refs.map((r) => (
            <Verse key={r} refId={r} />
          ))}
          {hs.map((h) => (
            <Saying key={h} id={h} />
          ))}
        </div>
      )}
    </div>
  );
}

function Verse({ refId }) {
  const list = ayat(refId);
  const ready = list.every(Boolean);
  const surah = list[0]?.surah;
  return (
    <figure className="ab-verse">
      {ready ? (
        <>
          <p lang="ar" dir="rtl" className="quran text-[1.4rem] leading-[1.9] text-ivory">
            {list.map((a) => a.ar).join(' ۝ ')}
          </p>
          <p className="mt-1 font-body text-[1.04rem] leading-snug text-ivory/90">{list.map((a) => a.en).join(' ')}</p>
        </>
      ) : (
        <a href={quranLink(refId)} target="_blank" rel="noopener noreferrer" className={LINK}>
          Read this verse at quran.com
        </a>
      )}
      <figcaption className="mt-1 font-body text-[0.98rem] italic text-ivory/60">
        Quran {refId}
        {surah ? `, ${surah}` : ''}
      </figcaption>
    </figure>
  );
}

function Saying({ id }) {
  const h = hadithById(id);
  const [ar, setAr] = useState(false);
  if (!h) return null;
  return (
    <figure className="ab-verse ab-saying">
      {h.context && <p className="font-body text-[1rem] leading-snug text-ivory/65">{h.context}</p>}
      <blockquote className="mt-1 font-body text-[1.06rem] leading-snug text-ivory/90">“{h.en}”</blockquote>
      {ar && h.ar && (
        <p lang="ar" dir="rtl" className="quran mt-1 text-[1.3rem] leading-[1.9] text-ivory">
          {h.ar}
        </p>
      )}
      <figcaption className="mt-1 flex flex-wrap items-center justify-between gap-x-3 font-body text-[0.96rem] italic text-ivory/60">
        <span>
          {h.collection} {h.number}
          {h.narrator ? `, narrated by ${h.narrator}` : ''}
        </span>
        {h.ar && (
          <button type="button" className={FOLD} aria-expanded={ar} onClick={() => setAr(!ar)}>
            {ar ? 'Hide the Arabic' : 'Read it in Arabic'}
          </button>
        )}
      </figcaption>
    </figure>
  );
}

// ── Pictures: shapes only, never a person, an angel or God ──

// The Throne's canopy at the top of the descent: wide and shallow, a created thing, never a point or a sun.
function Canopy() {
  return (
    <svg viewBox="0 0 300 70" className="ab-canopy" aria-hidden="true">
      <defs>
        <linearGradient id="ab-can2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6dc" stopOpacity=".6" />
          <stop offset="1" stopColor="#f0cd86" stopOpacity=".06" />
        </linearGradient>
      </defs>
      <path d="M10 62 C46 4, 254 4, 290 62 Z" fill="url(#ab-can2)" stroke="#f0cd86" strokeWidth="1.5" />
      {Array.from({ length: 14 }, (_, k) => (
        <path key={k} d={`M${10 + k * 20} 62 q10 7 20 0`} fill="none" stroke="#f0cd86" strokeOpacity=".55" />
      ))}
    </svg>
  );
}

// A painted strip for each level: hills, a river and round trees in the gardens; a span of light between; dark rock
// and a low glow in the Fire. Built as a string from fixed shapes (no reader's data in it).
const rnd = (n) => Math.abs(Math.sin(n * 91.7) * 43758.5) % 1;
const f1 = (n) => n.toFixed(1);
export function stripSvg(kind, i) {
  const W = 400;
  const H = 170;
  if (kind === 'g') {
    const hill = (y, amp, seed, fill) => {
      let d = `M0 ${y}`;
      for (let x = 0; x <= W; x += 50) d += ` Q${x + 25} ${f1(y - amp * rnd(seed + x))} ${x + 50} ${y}`;
      return `<path d="${d} V${H} H0Z" fill="${fill}"/>`;
    };
    let trees = '';
    for (let k = 0; k < 7; k++) {
      const x = 20 + rnd(i * 10 + k) * 360;
      const y = 112 + rnd(i * 7 + k) * 20;
      const r = 9 + rnd(i * 3 + k) * 9;
      trees += `<rect x="${f1(x - 1.2)}" y="${f1(y)}" width="2.4" height="${f1(r)}" fill="#2a3b22"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#5f8f4a"/><circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r * 0.3)}" r="${f1(r * 0.5)}" fill="#86b46a" opacity=".7"/>`;
    }
    const ry = 140 + (i % 3) * 6;
    const river = `M-10 ${ry} C 90 ${ry - 14} 180 ${ry + 12} 260 ${ry - 2} S 380 ${ry - 10} 410 ${ry}`;
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g" cx="${Math.round(30 + rnd(i) * 40)}%" cy="10%" r="80%"><stop offset="0" stop-color="#fff8dc"/><stop offset=".35" stop-color="#d9e6b0"/><stop offset="1" stop-color="#6d8f62"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>${hill(96, 28, i, '#7fa86a')}${hill(118, 22, i + 5, '#5d8a4c')}${trees}<path d="${river}" stroke="#bfe6f0" stroke-width="7" fill="none" opacity=".85"/><path d="${river}" stroke="#ffffff" stroke-width="1.5" fill="none" opacity=".7"/></svg>`;
  }
  if (kind === 'b') {
    const inner =
      i === 0
        ? `<ellipse cx="200" cy="170" rx="260" ry="40" fill="#ff7a3c" opacity=".3"/><path d="M0 90 Q200 70 400 90" stroke="#f0cd86" stroke-width="2" fill="none"/>`
        : i === 1
          ? `<rect x="0" y="40" width="${W}" height="100" fill="#2a2840"/><rect x="180" y="66" width="40" height="74" rx="20" fill="#f6e9c0" opacity=".85"/><rect x="0" y="40" width="${W}" height="3" fill="#6a6690"/>`
          : `<path d="M0 150 L60 110 L120 130 L200 70 L280 128 L340 104 L400 140 V170 H0Z" fill="#2c2b45"/><path d="M0 34 Q200 20 400 34" stroke="#fff6d8" stroke-opacity=".3" stroke-width="10" fill="none"/>`;
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3d63"/><stop offset=".55" stop-color="#1a1a2e"/><stop offset="1" stop-color="#3a140c"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#b)"/>${inner}</svg>`;
  }
  let rock = `M0 ${70 + i * 4}`;
  for (let x = 0; x <= W; x += 40) rock += ` L${x + 20} ${f1(48 + i * 4 + rnd(i * 13 + x) * 30)} L${x + 40} ${70 + i * 4}`;
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="f" cx="50%" cy="100%" r="80%"><stop offset="0" stop-color="#ffb070"/><stop offset=".25" stop-color="#d4502a"/><stop offset=".6" stop-color="#5a1a0e"/><stop offset="1" stop-color="#1a0806"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#f)"/><path d="${rock} V0 H0Z" fill="#160807"/><path d="M0 ${H} Q100 ${130 - i * 3} 200 ${H} T400 ${H}" fill="#2a0c06" opacity=".7"/></svg>`;
}
function Strip({ kind, i }) {
  const src = useMemo(() => `data:image/svg+xml;utf8,${encodeURIComponent(stripSvg(kind, i))}`, [kind, i]);
  return <img className="ab-strip" src={src} alt="" width="400" height="170" decoding="async" />;
}

// Motes: soft light drifting down through the gardens, embers rising through the Fire, a few stars between.
function Motes({ kind = 'g', on }) {
  const ref = useRef(null);
  const kindRef = useRef(kind);
  useEffect(() => {
    kindRef.current = kind;
  }, [kind]);
  useEffect(() => {
    if (!on) return undefined;
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return undefined;
    const size = () => {
      const d = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = window.innerWidth * d;
      canvas.height = window.innerHeight * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    size();
    window.addEventListener('resize', size);
    const list = Array.from({ length: 40 }, () => ({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.8, s: 0.2 + Math.random() * 0.6, p: Math.random() * 6.28 }));
    let raf = 0;
    const frame = (tm) => {
      const k = kindRef.current;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      for (const m of list) {
        const dir = k === 'f' ? -1 : k === 'g' ? 0.5 : 0.05;
        m.y += (dir * m.s) / 900;
        if (m.y < -0.02) m.y = 1.02;
        if (m.y > 1.02) m.y = -0.02;
        const sway = Math.sin(tm / 1800 + m.p) * 0.01;
        const a = k === 'b' ? 0.35 + 0.3 * Math.sin(tm / 900 + m.p) : 0.5;
        ctx.fillStyle = k === 'f' ? `rgba(255,${120 + Math.round(m.r * 30)},70,${a})` : k === 'g' ? `rgba(255,246,210,${a * 0.8})` : `rgba(220,210,255,${a})`;
        ctx.beginPath();
        ctx.arc((m.x + sway) * w, m.y * h, m.r, 0, 6.28);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [on]);
  return <canvas ref={ref} className={`ab-motes ${on ? 'on' : ''}`} aria-hidden="true" />;
}
