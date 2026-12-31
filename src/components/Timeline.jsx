import { useEffect, useRef, useState } from 'react';
import { go } from '../lib/router.js';
import { useStore } from '../lib/store.js';
import { Shell } from './Pyramid.jsx';
import { AGES, EVENTS } from '../lib/timeline.js';
import './timeline.css';
import { ArtCard, Scenery } from '../flat/Scenery.jsx';

/**
 * #/timeline, "The story of time": the whole story as one scroll, from the first light to the Last Day. Opened from
 * the Journey page. Each age opens with a band; each event is a card on a thick path that fills as the reader
 * scrolls, and "Watch the story" opens its first scene. Every card shows a scene's own picture, held still: land,
 * light and things, so no picture ever stands in for a prophet. The Final Messenger's events have no scene yet
 * (chapter 19 is paused): they show quiet desert and open nothing.
 */
// quiet desert, for the events with no scene
const QUIET = [['sands-dawn', 0], ['sands-dusk', 0], ['sands-day', 0]];

function Chop() {
  return (
    <span className="tl-chop" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M12 1 L14.6 7.7 L21.8 6.2 L17 12 L21.8 17.8 L14.6 16.3 L12 23 L9.4 16.3 L2.2 17.8 L7 12 L2.2 6.2 L9.4 7.7Z" fill="#fff9ee" />
      </svg>
    </span>
  );
}

function Event({ ev, i, at, seen }) {
  const [id, , title, when, line, more, scene, pic] = ev;
  const [open, setOpen] = useState(false);
  return (
    <article className={`tl-ev ${i % 2 ? 'l' : 'r'} ${i === at ? 'on' : ''} ${seen ? 'seen' : ''}`} id={`t-${id}`} data-i={i}>
      <div className="tl-seal" aria-hidden="true" />
      {when && (
        <div className="tl-carve" aria-hidden="true">
          {when}
        </div>
      )}
      <div className={`tl-card ${open ? 'open' : ''}`}>
        <div className="tl-plate">
          <div className="tl-frame">
            <ArtCard art={pic || QUIET[i % 3]} still zoom={pic ? 1.7 : 1.3} className="h-full w-full !rounded-none" />
            {when && <span className="tl-chip">{when}</span>}
          </div>
          <div className="tl-body">
            <h3>{title}</h3>
            <p>{line}</p>
            {open && <p>{more}</p>}
            <div className="tl-row">
              <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
                {open ? 'Less' : 'More'}
              </button>
              {scene && (
                <a
                  href={`#/scene/${scene}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(`/scene/${scene}`);
                  }}
                >
                  Watch the story
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Timeline() {
  useStore();
  const page = useRef(null);
  const tl = useRef(null);
  const fill = useRef(null);
  const [at, setAt] = useState(0);
  const [far, setFar] = useState(0);
  const [inside, setInside] = useState(false);

  // the event crossing the middle of the screen is "now"
  useEffect(() => {
    const cards = [...(tl.current?.querySelectorAll('.tl-ev') || [])];
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const en of entries) if (en.isIntersecting) setAt(+en.target.dataset.i);
      },
      { rootMargin: '-48% 0px -48% 0px' },
    );
    cards.forEach((c) => watcher.observe(c));
    return () => watcher.disconnect();
  }, []);

  // the spine fills as the reader scrolls, and the age and date show once the timeline begins
  useEffect(() => {
    const scroller = page.current?.closest('.thin-scroll');
    if (!scroller) return undefined;
    let ticking = false;
    const draw = () => {
      ticking = false;
      const r = tl.current.getBoundingClientRect();
      const mid = window.innerHeight / 2;
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      if (fill.current) fill.current.style.height = `${p * 100}%`;
      setInside(r.top < mid && r.bottom > mid);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(draw);
      }
    };
    scroller.addEventListener('scroll', onScroll, { passive: true });
    draw();
    return () => scroller.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setFar((f) => Math.max(f, at)), [at]);

  const [, age, , when] = EVENTS[at];
  const counts = Object.keys(AGES).map((k) => [k, EVENTS.filter((e) => e[1] === k).length]);
  let last = '';

  return (
    <Shell here="story" back="/story" wide>
      <div ref={page} className="tl-page" style={{ '--tone': AGES[age].tone }}>
        <header className="tl-hero">
          <div className="tl-shot">
            <Scenery id="heavens" beat={4} />
          </div>
          <h1>The story of time</h1>
          <p>From the first light to the Last Day. Scroll, and the ages pass.</p>
          <p className="tl-note">The stories are shown in order, most without a date, because their times are not known for sure. The few dates shown are estimates.</p>
          <nav aria-label="The five ages">
            <ol className="tl-ages">
              {counts.map(([k, n]) => (
                <li key={k}>
                  <a
                    href={`#age-${k}`}
                    aria-label={`${AGES[k].name}, ${n} ${n === 1 ? 'event' : 'events'}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(`age-${k}`)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <i style={{ background: AGES[k].patina }} />
                    {AGES[k].short}
                    <small>{n}</small>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </header>

        <div className={`tl-now ${inside ? 'on' : ''}`} aria-live="polite">
          <div>
            <b>{AGES[age].name}</b>
            {when && <i>{when}</i>}
          </div>
        </div>

        <div ref={tl} className="tl-line">
          <div className="tl-spine" aria-hidden="true">
            <div ref={fill} className="tl-fill" />
          </div>
          {EVENTS.map((ev, i) => {
            const band =
              ev[1] !== last ? (
                <section key={`age-${ev[1]}`} className="tl-age" id={`age-${ev[1]}`}>
                  <Chop />
                  <h2>{AGES[ev[1]].name}</h2>
                  <p>{AGES[ev[1]].line}</p>
                </section>
              ) : null;
            last = ev[1];
            return [band, <Event key={ev[0]} ev={ev} i={i} at={at} seen={i <= far} />];
          })}
        </div>

        <section className="tl-end">
          <h2>Every soul is shown what it carried</h2>
          <p>Tap "Watch the story" on any event to begin there.</p>
          <a
            className="btn-gold"
            href="#/story"
            onClick={(e) => {
              e.preventDefault();
              go('/story');
            }}
          >
            Back to your journey
          </a>
        </section>
      </div>
    </Shell>
  );
}
