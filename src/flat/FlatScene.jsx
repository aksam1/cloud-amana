import { useEffect, useRef, useState } from 'react';
import { E, clamp, sky, vg, band, V, stars } from './kit.js';
import { clock, draw, fit, reader, still as resting } from './stage.js';
import { pictures } from './scenes/index.js';

const make = (w, h) => {
  const e = document.createElement('canvas');
  e.width = w;
  e.height = h;
  return e;
};
// while a chapter's pictures arrive (and if they cannot): a plain evening sky
const waiting = (c, u) => {
  sky(c, ['#1b1258', '#4a2f9a', '#a05ab8', '#ff9a8f']);
  stars(c, u.t, { n: 50, a: 0.7 });
  band(c, 960, V.bot + 20, vg(c, 960, V.bot, ['#4a2f7a', '#1a1048']));
};
const WIPE = 0.95;
let lastFrame = null; // the closing picture of the scene just left, for the opening circle of the next

/**
 * One scene's moving picture. Each moment of the scene moves the same picture on; with reduced motion the picture
 * rests and moments change with a soft fade.
 */
export default function FlatScene({ scene, beat, start = 0, still = false, moment = 1, reduced = false, playing = true, foot = 1, className = '' }) {
  const ref = useRef(null);
  const live = useRef(null);
  const [failed, setFailed] = useState(false);

  if (!live.current || live.current.id !== scene.id) live.current = { id: scene.id, ck: clock(scene.beats.length, start), paint: null, prev: null, fade: 0, born: 0 };
  live.current.playing = playing;

  useEffect(() => {
    const L = live.current;
    if (beat === L.ck.beat) return;
    if (reduced) {
      L.prev = L.ck.beat;
      L.fade = performance.now();
    }
    L.ck.go(beat);
    L.kick?.();
  }, [beat, reduced]);

  useEffect(() => {
    const L = live.current;
    const cv = ref.current;
    const ctx = cv.getContext('2d', { alpha: false });
    let raf = 0;
    let last = 0;
    let gone = false;
    let quality = Math.min(window.devicePixelRatio || 1, 2);
    let slow = 0;
    let spare = null;
    const from = still ? null : lastFrame;
    const size = () => {
      const r = cv.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const q = Math.min(quality, Math.sqrt(2.4e6 / (r.width * r.height)));
      cv.width = Math.round(r.width * q);
      cv.height = Math.round(r.height * q);
      spare = null;
    };
    const frame = (c, u) => {
      fit(cv.width, cv.height, make);
      draw(c, L.paint || waiting, u, cv.width, cv.height, { foot });
    };
    const show = (now) => {
      if (!cv.width) return;
      if (still) {
        const ck = clock(scene.beats.length, L.ck.beat);
        ck.t = clamp(moment) * 9;
        return frame(ctx, reader(ck));
      }
      if (reduced) {
        const p = L.prev === null ? 1 : clamp((now - L.fade) / 700);
        if (p < 1) {
          spare = spare || make(cv.width, cv.height);
          frame(spare.getContext('2d', { alpha: false }), resting(L.ck.beat));
          frame(ctx, resting(L.prev));
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.globalAlpha = p;
          ctx.drawImage(spare, 0, 0);
          ctx.globalAlpha = 1;
        } else frame(ctx, resting(L.ck.beat));
        return p < 1;
      }
      frame(ctx, reader(L.ck));
      // the new scene opens in a circle over the last one
      if (from && L.ck.t < WIPE) {
        const p = E.io(clamp(L.ck.t / WIPE));
        const R = p * Math.hypot(cv.width, cv.height) * 0.9;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.beginPath();
        ctx.rect(0, 0, cv.width, cv.height);
        ctx.arc(cv.width / 2, cv.height * 0.38, R, 0, 7);
        ctx.clip('evenodd');
        ctx.drawImage(from, 0, 0, cv.width, cv.height);
        ctx.restore();
      }
      return true;
    };
    const loop = (now) => {
      if (gone) return;
      const d = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      L.ck.t += d;
      let more = false;
      try {
        const a = performance.now();
        more = show(now);
        const cost = performance.now() - a;
        // a phone that cannot keep up draws a slightly softer picture instead of a jerky one
        slow = cost > 24 || d > 0.045 ? slow + 1 : Math.max(0, slow - 0.5);
        if (slow > 40 && quality > 1) {
          quality = Math.max(1, quality - 0.4);
          slow = 0;
          size();
        }
      } catch (error) {
        console.error('[amanah] a picture failed to draw; the words go on', error);
        L.paint = null;
        setFailed(true);
      }
      raf = more && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf && !gone) {
        last = 0;
        raf = requestAnimationFrame(loop);
      }
    };
    L.kick = kick;
    const ro = new ResizeObserver(() => {
      size();
      kick();
    });
    ro.observe(cv);
    size();
    kick();
    pictures(scene.chapter)
      .then((P) => {
        if (gone) return;
        L.paint = P[scene.id] || null;
        cv.dataset.ready = L.paint ? 'yes' : 'none';
        kick();
      })
      .catch(() => setFailed(true));
    const vis = () => !document.hidden && kick();
    document.addEventListener('visibilitychange', vis);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener('visibilitychange', vis);
      if (!still && !reduced && cv.width) {
        lastFrame = make(cv.width, cv.height);
        lastFrame.getContext('2d').drawImage(cv, 0, 0);
        const mine = lastFrame;
        setTimeout(() => lastFrame === mine && (lastFrame = null), 1500);
      }
    };
  }, [scene, still, moment, reduced, foot]);

  return <canvas ref={ref} className={`absolute inset-0 h-full w-full ${className}`} aria-hidden="true" data-failed={failed || undefined} />;
}
