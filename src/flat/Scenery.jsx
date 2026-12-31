import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { sceneAt } from '../lib/sceneIndex.js';
import FlatScene from './FlatScene.jsx';

/*
 * A scene's own picture used as a page's art: the start screen, the band at the top of a page, a card. It is the
 * same drawing the story plays, held at one of its moments and gently alive (still, with reduced motion).
 */

/** Which picture stands at the top of which page: [scene, moment]. */
export const ART = {
  story: ['luqman', 1],
  explore: ['twoseas', 1],
  progress: ['search', 2],
  paths: ['valley', 2],
  worth: ['measure', 1],
  about: ['shore', 1],
  settings: ['search', 0],
  basics: ['righteous', 1],
  begin: ['gourd', 2],
  guide: ['plenty', 1],
  end: ['believed', 1],
  reflect: ['reasons', 1],
};

export function Scenery({ id, beat = 0, foot = 0, wipe = false, fps = 30, still = false, zoom = 1, focus = 840, className = '' }) {
  const reduced = useReducedMotion();
  // (a name that is no scene's is one of the site's own pictures: src/flat/scenes/c0.js)
  // the drawing needs only the scene's name, its chapter and how many moments have passed
  const scene = useMemo(() => ({ id, chapter: sceneAt[id]?.chapter ?? 0, beats: Array.from({ length: beat + 1 }) }), [id, beat]);
  return <FlatScene scene={scene} beat={beat} start={beat} reduced={!!reduced} foot={foot} wipe={wipe} fps={fps} still={still} zoom={zoom} focus={focus} className={className} />;
}

/** The band of art across the top of a page: the picture, cut along a soft hill in the page's own colour. */
export function Banner({ art, className = '' }) {
  const [id, beat] = Array.isArray(art) ? art : ART[art];
  return (
    <div className={`pointer-events-none absolute inset-x-0 top-0 h-[196px] overflow-hidden sm:h-[280px] short:h-[130px] ${className}`} aria-hidden="true">
      <Scenery id={id} beat={beat} />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-night/70 to-transparent" />
      <Hill />
    </div>
  );
}

/**
 * The same art as a rounded picture inside a page. It is drawn only when the reader comes near it; `still` draws it
 * once and leaves it, for the pages that hold many.
 */
export function ArtCard({ art, still = false, zoom = 1, focus = 840, className = '' }) {
  const box = useRef(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setNear(true), io.disconnect()), { rootMargin: '400px 0px' });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  const [id, beat] = Array.isArray(art) ? art : ART[art];
  return (
    <div ref={box} className={`relative overflow-hidden rounded-3xl bg-card ${className}`} aria-hidden="true">
      {near && <Scenery id={id} beat={beat} still={still} zoom={zoom} focus={focus} />}
    </div>
  );
}

function Hill() {
  return (
    <svg className="absolute inset-x-0 -bottom-px h-[34px] w-full sm:h-[52px]" viewBox="0 0 1200 60" preserveAspectRatio="none">
      <path d="M0 44 C 180 6 380 0 600 22 C 820 44 1010 50 1200 14 V60 H0z" fill="var(--color-night)" />
    </svg>
  );
}
