import { useState } from 'react';
import ONE from 'virtual:ayah/112:1';
import REFUGE from 'virtual:ayah/112:2';
import BEGETS from 'virtual:ayah/112:3';
import EQUAL from 'virtual:ayah/112:4';
import MESSENGERS from 'virtual:ayah/4:163';
import STORIES from 'virtual:ayah/12:111';
import { go } from '../lib/router.js';
import { quranLink } from '../lib/site.js';
import { markFound } from '../lib/store.js';
import { Icon } from './Ornaments.jsx';
import { Shell } from './Pyramid.jsx';

// The verses come whole from src/data/ayahs.json (virtual:ayah); "God" is left as written: this page is for a reader
// who is exploring, and it is where the name Allah is explained.
const BASICS = [
  {
    id: 'god',
    title: 'There is one God',
    line: 'Muslims call Him Allah, the Arabic word for God. He has no partner and no equal.',
    ref: '112:1-4',
    verses: [ONE, REFUGE, BEGETS, EQUAL],
  },
  {
    id: 'messengers',
    title: 'He sent messengers',
    line: 'Among them Nuh (Noah), Ibrahim (Abraham), Musa (Moses) and Isa (Jesus). Muslims hold that Muhammad was the last.',
    ref: '4:163',
    verses: [MESSENGERS],
  },
  {
    id: 'book',
    title: 'The Quran is His word',
    line: 'Muslims believe it was sent to Muhammad. Many of the stories here are told in it.',
    ref: '12:111',
    verses: [STORIES],
  },
];

/**
 * #/basics: three things Muslims believe, one tap each, for a reader who is exploring. It is the first step of
 * their path (src/lib/journey.js) and is never asked of a Muslim. Nothing is locked: they can go on at any time.
 */
export default function Basics() {
  const [open, setOpen] = useState(null);
  const [read, setRead] = useState(() => new Set());
  const tap = (id) => {
    setOpen(open === id ? null : id);
    setRead((was) => new Set([...was, id]));
  };
  const on = () => {
    markFound('basics');
    go('/next');
  };
  return (
    <Shell back="/" title="Three basics" stars>
      <h1 className="mt-4 font-display text-[1.8rem] font-semibold leading-tight text-gold-hi">Three things Muslims believe</h1>
      <p className="mt-2 font-body text-[1.1rem] leading-snug text-ivory/80">Tap each one. Then the stories will make sense.</p>

      <ul className="mt-5 grid gap-3">
        {BASICS.map((b, k) => (
          <li key={b.id} className={`rounded-2xl border bg-black/30 ${open === b.id ? 'border-gold-hi' : 'border-gold/35'}`}>
            <button type="button" aria-expanded={open === b.id} onClick={() => tap(b.id)} className="flex min-h-[56px] w-full items-center gap-3 px-4 py-2 text-left">
              <span aria-hidden="true" className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border font-display text-[1.05rem] ${read.has(b.id) ? 'border-gold-hi bg-gold/25 text-gold-hi' : 'border-gold/45 text-gold-hi'}`}>
                {read.has(b.id) ? <Icon name="check" className="h-4 w-4" /> : k + 1}
              </span>
              <span className="font-body text-[1.25rem] font-semibold leading-tight text-gold-hi">{b.title}</span>
              {read.has(b.id) && <span className="sr-only"> (read)</span>}
            </button>
            {open === b.id && (
              <div className="px-4 pb-4">
                <p className="font-body text-[1.12rem] leading-snug text-ivory/90">{b.line}</p>
                <p lang="ar" dir="rtl" className="quran mt-3 text-[1.45rem] leading-[1.95] text-ivory">
                  {b.verses.map((v) => v.ar).join(' ')}
                </p>
                <p className="mt-2 font-body text-[1.08rem] leading-snug text-ivory/85">{b.verses.map((v) => v.en).join(' ')}</p>
                <a href={quranLink(b.ref)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center font-body text-[1rem] italic text-ivory/65 underline decoration-gold/30 underline-offset-4 hover:text-ivory">
                  Quran {b.ref}, {b.verses[0].surah}
                </a>
              </div>
            )}
          </li>
        ))}
      </ul>

      <button type="button" className="btn-gold mt-5 self-start" onClick={on}>
        <Icon name="play" className="h-4 w-4" />
        {read.size === BASICS.length ? 'On to the first story' : 'Go to the stories'}
      </button>
    </Shell>
  );
}
