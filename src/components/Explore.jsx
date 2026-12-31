import { useEffect, useState } from 'react';
import { DOORS, GUIDE_DOOR, fresh, opened } from '../lib/discover.js';
import { go } from '../lib/router.js';
import { getState, markFound, useStore } from '../lib/store.js';
import { Icon } from './Ornaments.jsx';
import { Shell } from './Pyramid.jsx';

// Open to everyone from the start: it asks about the reader's own life, so nothing in the story has to come first.
const WORTH_DOOR = { id: 'worth', title: 'A mirror for your deeds', line: 'Thirty quick questions, each weighed by a verse or a saying. A score to reflect on.', icon: 'target', to: '/worth' };
// Open to everyone from the start too: the whole story on one scroll, oldest first.
const TIMELINE_DOOR = { id: 'timeline', title: 'The story of time', line: 'Every age and prophet on one scroll, oldest first.', icon: 'list', to: '/timeline' };
const WORTH_DOOR_CURIOUS = { ...WORTH_DOOR, title: 'What does the Quran value?', line: 'See what it says God loves in a person, each line with its verse or saying.' };

const TONES = ['bg-gold', 'bg-coral', 'bg-teal', 'bg-sky', 'bg-[#b08cff]', 'bg-leaf'];

/**
 * #/explore: the other ways into the same stories. None of them is a step on the path: the path is Journey.
 *
 * The doors open as the story reaches them (src/lib/discover.js). An open door is listed first, marked "New" on
 * the visit after it opened; a door still ahead says how it opens and can be opened now, by choice. Nothing here
 * is required, and nothing here opens by itself.
 */
export default function Explore() {
  const open = useStore(opened);
  const curious = useStore((s) => s.prefs.mode === 'curious');
  // the doors that are new on this visit, taken before the visit counts as having seen them
  const [news] = useState(() => fresh(getState()));
  const ready = DOORS.filter((d) => open[d.id]);
  const ahead = DOORS.filter((d) => !open[d.id]);
  const readyIds = ready.map((d) => d.id).join(' ');
  useEffect(() => {
    if (readyIds) markFound(...readyIds.split(' '));
  }, [readyIds]);
  return (
    <Shell here="explore" art="explore" guide>
      <h1 className="mt-4 font-display text-[clamp(2.6rem,11vw,3.6rem)] font-extrabold leading-none text-white">Explore</h1>
      <p className="mt-2 font-body text-[1.1rem] leading-snug text-ivory/80">Other ways into the same stories. Nothing here is required.</p>
      <ul className="mt-5 grid gap-3">
        {[TIMELINE_DOOR, ...ready, curious ? WORTH_DOOR_CURIOUS : WORTH_DOOR, GUIDE_DOOR].map((d, i) => (
          <li key={d.id}>
            <button type="button" onClick={() => go(d.to)} className="flex w-full items-start gap-4 rounded-3xl bg-card px-4 py-4 text-left transition-colors hover:bg-card-2">
              <Mark icon={d.icon} tone={TONES[i % TONES.length]} />
              <span className="min-w-0">
                <span className="flex flex-wrap items-baseline gap-x-2 font-body text-[1.22rem] font-bold leading-tight text-gold-hi">
                  {d.title}
                  {news[d.id] && <span className="rounded-full border border-line px-2 py-px text-[0.95rem] font-normal text-gold-hi">Ready</span>}
                </span>
                <span className="mt-1 block font-body text-[1.05rem] leading-snug text-ivory/80">{d.line}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {ahead.length > 0 && (
        <section className="mt-7" aria-labelledby="ahead">
          <h2 id="ahead" className="font-body text-[1.2rem] font-bold text-ivory/85">
            Still ahead
          </h2>
          <p className="mt-1 font-body text-[1.02rem] leading-snug text-ivory/75">These open as you go. You can open any of them now.</p>
          <ul className="mt-3 grid gap-2">
            {ahead.map((d) => (
              <li key={d.id} className="flex items-start gap-3 rounded-2xl border border-dashed border-line bg-card px-4 pb-1 pt-3">
                <Mark icon={d.icon} dim />
                <span className="min-w-0 flex-1">
                  <span className="block font-body text-[1.12rem] font-bold leading-tight text-ivory/85">{d.title}</span>
                  <span className="mt-0.5 block font-body text-[1rem] leading-snug text-ivory/80">{d.line}</span>
                  <span className="mt-0.5 block font-body text-[0.98rem] leading-snug text-ivory/70">{d.opens}</span>
                  {/* the way to open it now, always in the same place: under what it is and how it opens */}
                  <span className="block">
                    <button type="button" className="min-h-[44px] font-body text-[1rem] text-gold-hi underline decoration-gold/70 decoration-2 underline-offset-4 hover:text-gold-hi" onClick={() => go(d.to)} aria-label={`Open ${d.title.toLowerCase()} now`}>
                      Open it now
                    </button>
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <button type="button" className="hud-btn mt-6 self-start" onClick={() => go('/story')}>
        <Icon name="book" className="h-4 w-4" />
        Or follow the whole story in order
      </button>
    </Shell>
  );
}

/** A door's round mark, in a colour of its own (the two abodes keep their diamond: one shape above, one below). */
function Mark({ icon, tone = 'bg-gold', dim = false }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-2xl ${dim ? 'h-10 w-10 bg-card-2 text-ivory/80' : `mt-0.5 h-12 w-12 ${tone} text-ink`}`} aria-hidden="true">
      {icon === 'diamond' ? (
        <svg viewBox="-12 -12 24 24" className={dim ? 'h-5 w-5' : 'h-6 w-6'} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
          <path d="M0 -10 L8 0 L0 10 L-8 0 Z" />
          <path d="M-8 0 H8" />
        </svg>
      ) : (
        <Icon name={icon} className={dim ? 'h-5 w-5' : 'h-6 w-6'} />
      )}
    </span>
  );
}
