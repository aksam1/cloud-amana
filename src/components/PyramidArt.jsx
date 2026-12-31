import { useEffect, useMemo, useRef } from 'react';
import PYART from '../lib/pyramidArt.js';
import { LEVELS } from '../lib/pyramid.js';
import { go } from '../lib/router.js';
import './pyramid.css';

// The painted pyramid as a picture, wherever the site shows the pyramid outside its own page (the end of a lesson,
// the reflection's result, Progress): the same drawing as #/pyramid. `level` lights one level; a tap on a level
// climbs to it on the pyramid page.
const PLAIN = { islam: 'What you do', iman: 'What you believe', ihsan: 'How you worship' };

export default function PyramidArt({ level, className = '', tap = true }) {
  const ref = useRef(null);
  const html = useMemo(() => PYART.diagram(Object.fromEntries(LEVELS.map((l) => [l.id, `${l.title}, ${PLAIN[l.id]}: open it on the pyramid`]))), []);
  useEffect(() => {
    ref.current?.querySelectorAll('.tier').forEach((t) => {
      t.classList.toggle('on', t.dataset.id === level);
      if (!tap) {
        t.removeAttribute('role');
        t.removeAttribute('tabindex');
        t.removeAttribute('aria-label');
      }
    });
  }, [level, tap]);
  const open = (e) => {
    if (!tap) return;
    const t = e.target.closest?.('.tier');
    if (!t || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    go(`/pyramid?at=${t.dataset.id}`);
  };
  return <div ref={ref} className={`pyr pyr-art ${className}`} onClick={open} onKeyDown={open} dangerouslySetInnerHTML={{ __html: html }} />;
}
