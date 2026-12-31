import { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { verseArabic, verseAyah } from '../lib/story.js';
import { quranLink } from '../lib/site.js';

// Voices are told apart by colour alone, never by a drawn face: divine speech is gold on the deep indigo card.
const VOICES = {
  divine: { ar: 'text-gold-hi', en: 'text-ivory' },
  angels: { ar: 'text-[#bfe4ff]', en: 'text-ivory' },
  iblis: { ar: 'text-[#ffa57d]', en: 'text-[#ffe4d6]' },
  whisper: { ar: 'text-[#d9c0ff]', en: 'text-[#f0e6ff]' },
  qabil: { ar: 'text-[#ff9a92]', en: 'text-[#ffe2df]' },
  habil: { ar: 'text-white', en: 'text-ivory' },
  people: { ar: 'text-[#ffe3a6]', en: 'text-ivory' },
  plain: { ar: 'text-[#ffe9c4]', en: 'text-ivory' },
};

const FIT_MIN = 0.66; // a long verse on a phone is never set smaller than this share of its usual size

const PLACE = {
  sky: 'top-[13%] sm:top-[11%] short:top-[3%]',
  center: 'top-1/2 -translate-y-1/2',
  // The lower third stacks just above the chronicle on tablets (`--dock` is the chronicle's top) and sits
  // beside it on wide screens, clear of the continue button. On phones the chronicle already fills the
  // lower third, so the verse rises to the top and the middle of the frame, where scenes put their
  // subject, stays clear.
  lower: 'top-[11%] sm:top-auto sm:bottom-[calc(var(--dock,140px)_+_12px)] short:top-[3%] short:bottom-auto lg:bottom-[150px] lg:left-[448px] lg:right-6 lg:mx-0 lg:w-auto',
};

/**
 * `tone: "parchment"` (scene-level) sets captions on parchment, for bright scenes where light text would vanish.
 * `dock` is how far up the screen the chronicle reaches (px), for verses placed in the lower third.
 * `onCrowded` is called when, on a phone, the verse cannot fit above the chronicle even at its smallest size.
 * `pen` (scene-level) writes the Arabic word by word, right to left, each word inked thick and settling
 * thin, and fades the English in word by word beneath it.
 */
export function VerseCaption({ verse, tone, dock, pen = false, onCrowded }) {
  const a = verseAyah(verse);
  if (!a) return null;
  const v = VOICES[verse.style || 'divine'] || VOICES.divine;
  const place = verse.place || 'sky';
  const cream = tone === 'parchment';
  const ar = verseArabic(verse);
  const revealMs = verse.showAr === false ? 900 : Math.min(3200, 900 + ar.length * 32);
  const arWords = ar.split(' ');
  const enWords = verse.en.split(' ');
  const enStart = (revealMs / 1000) * 0.55;

  // On a phone the verse sits above the chronicle, on a larger screen above it or beside it. A long verse is set
  // smaller, step by step, until all of it shows clear of the chronicle: no part of a verse may hide behind it.
  const box = useRef(null);
  const [fit, setFit] = useState(1);
  const asked = useRef(false);
  const seen = useRef(dock || 0);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    // the chronicle has stepped aside (see below): set the verse afresh in the room it now has
    // (on a wide screen any settling back counts: the story box can stand taller for a moment as its line changes)
    if ((dock || 0) < seen.current - (window.innerWidth >= 640 ? 4 : 40)) {
      seen.current = dock || 0;
      setFit(1);
      return;
    }
    seen.current = dock || 0;
    let room = window.innerHeight - (dock || 0) - 10 - el.offsetTop;
    let height = el.offsetHeight;
    // a larger screen has width to spare: only a card that really runs into the chronicle is set smaller
    if (window.innerWidth >= 640) {
      const panel = document.querySelector('[data-chronicle]')?.getBoundingClientRect();
      const card = el.firstElementChild?.getBoundingClientRect();
      if (!panel?.width || !card || card.left >= panel.right || card.top >= panel.bottom) return;
      // where the card will rest: it may still be rising into place
      const rising = new DOMMatrix(getComputedStyle(el).transform).m42;
      room = panel.top - 2 - (card.top - rising);
      height = card.height;
    }
    if (height <= room) return;
    // (on a wide screen a little smaller often saves a whole line, so it goes down in small steps and keeps what it can)
    const step = window.innerWidth >= 640 ? 0.93 : Math.min(0.94, Math.max(0.8, Math.sqrt(Math.max(room, 1) / height)));
    if (fit > FIT_MIN) setFit((f) => Math.max(FIT_MIN, f * step));
    // still too tall at its smallest (a small phone): ask the chronicle to fold away for this moment
    else if (!asked.current && onCrowded) {
      asked.current = true;
      onCrowded();
    }
  }, [dock, fit, onCrowded]);
  const arSize = place === 'lower' ? 'clamp(22px,2.4vw,40px)' : 'clamp(24px,3.2vw,50px)';

  return (
    <motion.figure
      ref={box}
      data-verse
      className={`pointer-events-none absolute inset-x-0 z-20 mx-auto w-[min(100vw,880px)] px-3 text-center ${PLACE[place] || PLACE.sky}`}
      style={dock ? { '--dock': `${dock}px` } : undefined}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.6 } }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className={`${cream ? 'parchment' : 'rounded-[24px] bg-night/90'} px-5 sm:px-10 ${fit < 1 ? 'py-3' : 'py-4 sm:py-5'}`}>
        {verse.who && (
          <figcaption className={`mb-2 font-body text-[1rem] ${cream ? 'text-ink-soft' : 'text-gold'}`}>
            {verse.who}
          </figcaption>
        )}
        {/* showAr: false when the same words are already written into the scene as calligraphy */}
        {verse.showAr !== false && (
          <div>
            <p
              lang="ar"
              dir={pen ? 'rtl' : undefined}
              // docked in the lower third, the verse sets smaller so it keeps to one line and the scene above stays clear
              className={`quran ${pen ? '' : 'ink-reveal'} ${place === 'lower' ? 'text-[clamp(22px,2.4vw,40px)]' : 'text-[clamp(24px,3.2vw,50px)]'} ${cream ? 'text-ink' : v.ar}`}
              style={{ '--dur': `${revealMs}ms`, ...(fit < 1 ? { fontSize: `calc(${arSize} * ${fit})`, lineHeight: 1.85 } : null) }}
            >
              {pen
                ? arWords.map((w, i) => (
                    <span key={i}>
                      {i > 0 && ' '}
                      <span className="pen-word" style={{ '--d': `${(i * revealMs) / arWords.length}ms`, '--w': `${Math.max(500, (revealMs / arWords.length) * 1.8)}ms` }}>
                        {w}
                      </span>
                    </span>
                  ))
                : ar}
            </p>
          </div>
        )}
        <motion.blockquote
          // (on a wide screen a long verse's translation spreads wider before it shrinks much)
          className={`mx-auto mt-1 font-body text-[clamp(17px,1.55vw,24px)] leading-snug ${fit < 1 ? 'max-w-[60ch] sm:max-w-[84ch]' : 'max-w-[60ch]'} ${cream ? 'text-ink' : v.en}`}
          style={{ ...(fit < 1 ? { fontSize: `calc(clamp(17px,1.55vw,24px) * ${Math.max(fit, window.innerWidth >= 640 ? 0.92 : 0.84)})` } : null) }}
          initial={pen ? false : { opacity: 0, y: 6 }}
          animate={pen ? undefined : { opacity: 1, y: 0 }}
          transition={{ delay: enStart, duration: 1.1 }}
        >
          {pen
            ? enWords.map((w, i) => (
                <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: enStart + i * 0.09, duration: 0.7, ease: 'easeOut' }}>
                  {i === 0 ? '“' : ''}
                  {w}
                  {i === enWords.length - 1 ? '”' : ' '}
                </motion.span>
              ))
            : `“${verse.en}”`}
        </motion.blockquote>
        <motion.div
          className={`mt-2 font-body text-[0.95rem] ${cream ? 'text-ink-soft' : 'text-gold'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: pen ? enStart + enWords.length * 0.09 : (revealMs / 1000) * 0.8, duration: 1 }}
        >
          Quran {verse.ref.replace('-', '–')}, {a.surah}
        </motion.div>
      </div>
    </motion.figure>
  );
}

/**
 * A verse moment whose verified text has not been fetched yet. Quran text is never typed in, so the moment
 * shows its reference and a link to read the verse, in the place the verse will take.
 */
export function PendingCaption({ pending, dock }) {
  return (
    <motion.figure
      className={`pointer-events-none absolute inset-x-0 z-20 mx-auto w-[min(92vw,560px)] px-4 text-center ${PLACE[pending.place] || PLACE.sky}`}
      style={dock ? { '--dock': `${dock}px` } : undefined}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <a
        href={quranLink(pending.ref)}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto inline-flex min-h-[44px] flex-wrap items-center justify-center gap-x-2 rounded-full border border-line bg-card px-5 py-2 font-body text-[1.05rem] leading-tight text-ivory"
      >
        <span>Quran {pending.ref.replace('-', '–')}</span>
        <span className="text-ivory/85">Read this verse at quran.com</span>
      </a>
    </motion.figure>
  );
}
