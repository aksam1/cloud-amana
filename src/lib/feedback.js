// Every press answers back: a small ring of gold light opens where the finger or pointer landed. One listener for
// the whole app (main.jsx), like the click sound in taps.js, so no page has to remember it. It is decoration only:
// it takes no pointer events, is hidden from screen readers and stays away with reduced motion.
import { SEL } from './taps.js';

export function listenForRipples(root = document) {
  const on = (e) => {
    if (e.button || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.target?.closest?.(SEL);
    if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true') return;
    // a key press "clicks" with no position: ring the middle of the control instead
    const box = e.detail === 0 ? el.getBoundingClientRect() : null;
    const ring = document.createElement('span');
    ring.className = 'tap-ripple';
    ring.setAttribute('aria-hidden', 'true');
    ring.style.left = `${box ? box.left + box.width / 2 : e.clientX}px`;
    ring.style.top = `${box ? box.top + box.height / 2 : e.clientY}px`;
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 600);
  };
  root.addEventListener('click', on, true);
  return () => root.removeEventListener('click', on, true);
}
