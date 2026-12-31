import { useEffect } from 'react';
import { Shell } from './Pyramid.jsx';
import { TOUR, startTour, open } from '../lib/tour.js';
import heavens from '../assets/previews/heavens.webp';
import { stripSvg } from '../lib/abodesArt.js';
import PYART from '../lib/pyramidArt.js';
import './tour.css';

/**
 * #/tour, "What's new": the draft's four new pieces in order, so the owner can look through them one after another.
 * Each card opens its piece; each piece ends with the next one (TourNext.jsx, public/preview/tour.js).
 */
const svgUrl = (svg) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

// small paintings for the cards: light, land and stone, never a figure
// the pyramid's card shows the pyramid itself, as it is drawn on its page
const PYRAMID = (() => {
  const raw = PYART.diagram({ islam: 'Islam', iman: 'Iman', ihsan: 'Ihsan' });
  const body = raw.slice(raw.indexOf('>') + 1).replace(/<polygon class="rim"[^>]*>/g, '');
  return svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 10 520 380" font-family="Georgia, serif"><rect x="-60" y="10" width="520" height="380" fill="#0e1a2e"/>${body}`);
})();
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
