import { useEffect } from 'react';
import { Shell } from './Pyramid.jsx';
import { TOUR, startTour, open } from '../lib/tour.js';
import heavens from '../assets/previews/heavens.webp';
import { stripSvg } from '../lib/abodesArt.js';
import './tour.css';

/**
 * #/tour, "What's new": the draft's four new pieces in order, so the owner can look through them one after another.
 * Each card opens its piece; each piece ends with the next one (TourNext.jsx, public/preview/tour.js).
 */
const svgUrl = (svg) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

// small paintings for the cards: light, land and stone, never a figure
const PYRAMID = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><defs><radialGradient id="s" cx="50%" cy="20%" r="80%"><stop offset="0" stop-color="#3a3350"/><stop offset="1" stop-color="#0d0b14"/></radialGradient><linearGradient id="p" x1="0" x2="1"><stop offset="0" stop-color="#f3d48b"/><stop offset=".55" stop-color="#c8913e"/><stop offset="1" stop-color="#6e4a1e"/></linearGradient></defs><rect width="160" height="90" fill="url(#s)"/><path d="M0 72 Q40 62 80 70 T160 66 V90 H0Z" fill="#1d1724"/><path d="M80 14 L124 74 H36Z" fill="url(#p)"/><path d="M80 14 L124 74 H80Z" fill="#000" opacity=".22"/><g stroke="#2a1d0c" stroke-width="1.2" opacity=".55"><path d="M66 33 H94"/><path d="M58 44 H102"/><path d="M50 55 H110"/><path d="M43 65 H117"/></g><circle cx="80" cy="14" r="5" fill="#fff3d0" opacity=".9"/></svg>`,
);
const MIRROR = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><defs><radialGradient id="s" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#1f3a33"/><stop offset="1" stop-color="#0a1312"/></radialGradient><radialGradient id="m" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#fbf3dd"/><stop offset=".5" stop-color="#9fc7bb"/><stop offset="1" stop-color="#2e5a50"/></radialGradient></defs><rect width="160" height="90" fill="url(#s)"/><path d="M58 78 V38 Q58 14 80 12 Q102 14 102 38 V78Z" fill="none" stroke="#c8913e" stroke-width="4"/><path d="M62 76 V39 Q62 18 80 16 Q98 18 98 39 V76Z" fill="url(#m)"/><path d="M68 30 Q74 22 82 21" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/><path d="M50 80 H110" stroke="#c8913e" stroke-width="3"/></svg>`,
);
const PICTURE = { timeline: heavens, abodes: svgUrl(stripSvg('g', 0)), pyramid: PYRAMID, mirror: MIRROR };

export default function Tour() {
  useEffect(() => startTour(), []);
  return (
    <Shell here="explore" back="/" stars>
      <div className="tour">
        <h1>What&rsquo;s new</h1>
        <p className="tour-sub">Four new pieces, in order. Take them one after another, or tap any of them.</p>
        <ol className="tour-list">
          {TOUR.map((t, i) => (
            <li key={t.id}>
              <button type="button" className="tour-card" onClick={() => open(t.href)}>
                <img src={PICTURE[t.id]} alt="" />
                <span className="tour-text">
                  <span className="tour-n">{i + 1}</span>
                  <b>{t.title}</b>
                  <span>{t.line}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="btn-gold tour-go" onClick={() => open(TOUR[0].href)}>
          Start with the story of time
        </button>
        <p className="tour-fine">A draft for review. None of this is on the live site yet.</p>
      </div>
    </Shell>
  );
}
