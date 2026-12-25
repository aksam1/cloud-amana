// How sharp the scenes are drawn on this screen, in one place, so the canvas, the paintings and the specks of
// dust and stars all agree on it.
import { visibleHeight } from './space.js';

/**
 * iPhones and iPads. Their browser reports four cores for any machine with fewer than eight (an iPhone has six)
 * and says nothing about memory, so neither number means an iPhone is a weak machine.
 */
export const isAppleTouch = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

/** A machine with little to draw with: one screen pixel per CSS pixel, and no extras. */
export const isSmall = () => !isAppleTouch() && (navigator.hardwareConcurrency ?? 8) <= 4;

/** A machine that cannot hold larger paintings than the scenes ask for. */
export const isShortOfMemory = () => isSmall() || (!isAppleTouch() && (navigator.deviceMemory ?? 8) <= 4);

let chip;
/** The widest painting the graphics chip takes, asked once. */
export function widestPainting() {
  if (!chip) {
    const gl = document.createElement('canvas').getContext('webgl2');
    chip = gl?.getParameter(gl.MAX_TEXTURE_SIZE) ?? 4096;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }
  return chip;
}

// Set when scenes have been running slowly on this visit (see stepDown). Nothing is stored.
let ceiling = Infinity;

/** Drawing pixels per CSS pixel: a phone up to 2, a computer up to 1.75. */
export function canvasDpr() {
  if (isSmall()) return 1;
  const phone = window.matchMedia('(max-width: 820px), (max-height: 500px)').matches;
  return Math.max(1, Math.min(window.devicePixelRatio || 1, phone ? 2 : 1.75, ceiling));
}

/** Frames at `dpr` were too slow: draw the scenes that follow a step lower. */
export function stepDown(dpr) {
  if (dpr > 1.25) ceiling = Math.max(1.25, dpr - 0.5);
}

/** Drawing pixels per design unit at the usual camera distance. */
export function screenPpu() {
  const h = Math.max(window.innerHeight, 1);
  return (h * canvasDpr()) / visibleHeight(window.innerWidth / h);
}
