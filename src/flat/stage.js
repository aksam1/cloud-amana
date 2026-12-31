// Draws one scene of the story on a canvas: which picture, how far each of its moments has come, and the fade for the words.
import { V, E, clamp, rnd, setView, clearSprites, sprite } from './kit.js';

/** A scene's clock. Moments already passed are finished, moments to come have not begun. */
export function clock(n, beat = 0) {
  const at = Array.from({ length: n }, (_, i) => (i < beat ? -90 : i === beat ? 0 : Infinity));
  return {
    at,
    beat,
    t: 0,
    go(next) {
      for (let i = 0; i < n; i++) {
        if (i < next) at[i] = i === this.beat || at[i] <= this.t ? Math.min(at[i], this.t) : this.t - 90;
        else if (i === next) at[i] = this.t;
        else at[i] = Infinity;
      }
      this.beat = next;
    },
  };
}
/** What a painter reads: u.t seconds, u.k(moment, delay, length, ease) 0–1, u.on(moment) whether it has begun. */
export const reader = (ck) => ({
  t: ck.t,
  i: ck.beat,
  k: (j, d = 0, len = 1.6, e = E.io) => {
    const s = ck.at[j];
    return s === undefined || s === Infinity ? 0 : e(clamp((ck.t - s - d) / len));
  },
  since: (j) => (ck.at[j] === undefined || ck.at[j] === Infinity ? 0 : Math.min(90, ck.t - ck.at[j])),
  on: (j) => ck.at[j] !== undefined && ck.at[j] !== Infinity,
});
/** The calm version: each moment at rest, nothing moving. */
export const still = (beat, t = 4) => ({ t, i: beat, k: (j) => (j <= beat ? 1 : 0), since: (j) => (j < beat ? 90 : j === beat ? 8 : 0), on: (j) => j <= beat });

let sizeKey = '';
export function fit(w, h, make) {
  V.make = make;
  setView(w, h);
  const k = `${w}x${h}`;
  if (k !== sizeKey) clearSprites();
  sizeKey = k;
}
export function draw(c, paint, u, w, h, { foot = 1 } = {}) {
  c.setTransform(V.scale, 0, 0, V.scale, -V.l * V.scale, -V.top * V.scale);
  c.globalAlpha = 1;
  c.globalCompositeOperation = 'source-over';
  c.save();
  paint(c, u);
  c.restore();
  if (foot) {
    // a darker foot, so the words always read
    const wide = V.r - V.l > 1100;
    const y = wide ? V.bot - 520 : Math.min(V.bot - 620, 1010);
    const g = c.createLinearGradient(0, y, 0, V.bot);
    g.addColorStop(0, 'rgba(16,8,52,0)');
    g.addColorStop(0.38, `rgba(16,8,52,${(wide ? 0.42 : 0.66) * foot})`);
    g.addColorStop(1, `rgba(13,6,44,${(wide ? 0.9 : 0.95) * foot})`);
    c.fillStyle = g;
    c.fillRect(V.l - 10, y, V.r - V.l + 20, V.bot - y + 10);
  }
  const G = sprite('grain', 240, 240, (x) => {
    for (let i = 0; i < 1400; i++) {
      x.fillStyle = i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.06)';
      x.fillRect(rnd(i) * 240, rnd(i + 0.5) * 240, 1.6, 1.6);
    }
  });
  if (!G.pat) G.pat = c.createPattern(G.cv, 'repeat');
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = G.pat;
  c.fillRect(0, 0, w, h);
}
