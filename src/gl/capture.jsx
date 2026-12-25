// Turns any 2D layer into a painted card for the WebGL stage: the layer renders offscreen with its
// animations skipped to their final state, its SVG is drawn into a canvas, and the canvas becomes a
// texture. The look of the flat scenes carries over exactly; the GL stage adds depth, light and motion.
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { MotionGlobalConfig, motionValue } from 'motion/react';
import { CanvasTexture, LinearFilter, LinearMipmapLinearFilter } from 'three';
import { LAYERS } from '../layers/index.js';
import { StageCtx } from '../components/stageKit.jsx';
import { AREA } from './space.js';
import { isAppleTouch, isShortOfMemory, screenPpu, widestPainting } from './quality.js';

const MAX = 4096;
/** Texture pixels per design unit a painting is made at when its layer asks for nothing else. */
export const BASE_PPU = 0.7;
const cache = new Map();
const STILL = { x: motionValue(0), y: motionValue(0), z: motionValue(1), r: motionValue(0), s: motionValue(1) };
// A frame (so motion has applied its final values), or a longer wait where frames are not being drawn
// (a background tab), so painting never stalls.
const frame = () =>
  new Promise((r) => {
    requestAnimationFrame(() => r());
    setTimeout(r, 250);
  });
// Paints overlap, and motion's skip switch is global: it stays on until the last paint in flight is done.
let painting = 0;
let skipBefore = false;

// Only the art: placement and timing belong to the card, not to the picture painted on it.
const CARD_KEYS = new Set(['key', 'show', 'at', 'reveal', 'move', 'area', 'ppu', 'fade', 'z', 'depth', 'fog', 'focus', 'renderOrder', 'opacity', 'tint', 'light', 'sat', 'bright', 'blur', 'hue', 'rough', 'feather', 'dx', 'dz', 'shatter']);
// (`fade` as a word, such as "none" or "out", belongs to the painter: the animals' own fading at the ends of
// their walks; only a number is the card's time to come and go. Likewise `light` as a word, such as a town's
// "left" or the waves' highlight colour, is the painter's; only a number is the card's light.)
export const artOf = (cfg) => Object.fromEntries(Object.entries(cfg).filter(([k, v]) => !CARD_KEYS.has(k) || ((k === 'fade' || k === 'light') && typeof v === 'string')));

/** The design area a card captures: its own `area`, the painter's `bounds` for what it draws, or three frames. */
export const areaOf = (layer) => layer.area ?? LAYERS[layer.type]?.bounds?.(layer) ?? AREA;

// How big the paintings may be on this device. A machine short of memory keeps the sizes the scenes ask for;
// otherwise each painting is made to match the screen pixels it will cover. `pixels` is the largest single
// painting, `scene` what one scene's paintings should hold, and `budget` what all the paintings kept may hold
// (four bytes a pixel, a third again for the smaller copies).
function device() {
  if (isShortOfMemory()) return { pixels: MAX * MAX, scene: 0, budget: 600e6 };
  // iPhones and iPads limit the memory a page's canvases may hold, so they keep less
  if (isAppleTouch()) return { pixels: 4e6, scene: 220e6, budget: 320e6, fine: 1 };
  // a touch screen is a phone or tablet; a narrow window on a computer still has the computer's memory
  const touch = window.matchMedia('(pointer: coarse)').matches;
  // `fine`: a phone paints to its screen pixels and no finer, as every pixel is time it waits; a computer paints a
  // little finer, for the drift of the camera and lines that run at a slant
  if (touch) return { pixels: 4e6, scene: 260e6, budget: 600e6, fine: 1 };
  // `wide`: a computer's backdrops, three frames across, may be painted past the usual widest, where the chip allows
  return { pixels: 10e6, wide: { pixels: 16e6, side: Math.min(8192, widestPainting()) }, scene: 900e6, budget: 1400e6, fine: 1.15 };
}

const pixelsOf = ([x0, y0, x1, y1]) => (x1 - x0) * (y1 - y0);
const BYTES = 5.33;

/**
 * The resolution to paint each of a scene's cards at, in texture pixels per design unit. A painting with fewer
 * pixels than the screen shows it with is stretched and looks soft, so each gets as many as it is shown with
 * (`zoom`: how much closer than usual the camera comes to it), within what the device can hold, and never fewer
 * than its layer asks for (`own`). A crowded scene is held back evenly.
 */
export function paintPlan(cards) {
  const d = device();
  const own = cards.map((c) => c.own ?? BASE_PPU);
  if (!d.scene) return own;
  const screen = screenPpu();
  const wanted = (pixels, side) =>
    cards.map(({ area, zoom = 1 }, i) => {
      const [x0, y0, x1, y1] = area;
      const most = Math.min(Math.sqrt(pixels / pixelsOf(area)), side / (x1 - x0), side / (y1 - y0));
      return Math.max(own[i], Math.min(screen * zoom * d.fine, most));
    });
  const bytes = (ppu) => cards.reduce((sum, c, i) => sum + pixelsOf(c.area) * ppu[i] * ppu[i] * BYTES, 0);
  const want = wanted(d.pixels, MAX);
  const share = Math.min(1, Math.sqrt(d.scene / Math.max(bytes(want), 1)));
  const plan = want.map((w, i) => Math.max(own[i], w * share));
  if (!d.wide) return plan;
  // the backdrops then grow only into room the scene has left, so nothing else is painted smaller for them
  const most = wanted(d.wide.pixels, d.wide.side).map((w, i) => Math.max(w, plan[i]));
  const room = Math.max(0, d.scene - bytes(plan));
  const t = Math.min(1, room / Math.max(bytes(most) - bytes(plan), 1));
  return plan.map((p, i) => Math.sqrt(p * p + t * (most[i] * most[i] - p * p)));
}

// Finished paintings are kept so a shot can be shown again at once, the longest unused going first once they
// hold more memory than the device should give them. A card still on screen keeps its own painting.
const sizes = new Map();
function keep(key, bytes) {
  sizes.set(key, bytes);
  let held = 0;
  for (const n of sizes.values()) held += n;
  const { budget } = device();
  for (const [old, n] of sizes) {
    if (held <= budget || old === key) break;
    held -= n;
    sizes.delete(old);
    cache.get(old)?.then((r) => r.texture.dispose());
    cache.delete(old);
  }
}

/** Paint `cfg` (a 2D layer) over the design `area` [x0, y0, x1, y1] at `ppu` texture pixels per design unit. */
export function captureLayer(cfg, area, ppu = BASE_PPU) {
  const art = artOf(cfg);
  const key = JSON.stringify([art, area, ppu]);
  if (!cache.has(key)) {
    const job = paint(art, area, ppu);
    // a painting that came out empty is not kept, so the next request paints it again
    job.then((r) => {
      if (r.empty) cache.delete(key);
      else keep(key, r.w * r.h * 5.33);
    });
    cache.set(key, job);
  } else if (sizes.has(key)) {
    const bytes = sizes.get(key);
    sizes.delete(key);
    sizes.set(key, bytes);
  }
  return cache.get(key);
}

async function paint(cfg, area, ppu) {
  // begin outside whatever React work asked for the painting, so the synchronous render below is allowed
  await null;
  const [x0, y0, x1, y1] = area;
  const side = device().wide?.side ?? MAX;
  const k = Math.min(ppu, side / (x1 - x0), side / (y1 - y0));
  const w = Math.round((x1 - x0) * k);
  const h = Math.round((y1 - y0) * k);
  const host = document.createElement('div');
  host.style.cssText = `position:fixed;left:-100000px;top:0;width:${w}px;height:${h}px;pointer-events:none;contain:strict;`;
  document.body.appendChild(host);
  const root = createRoot(host);
  const Comp = LAYERS[cfg.type];
  const ctx = { vb: [x0, y0, x1 - x0, y1 - y0], size: { w, h }, cam: STILL, reduced: true, scene: {} };
  if (painting++ === 0) skipBefore = MotionGlobalConfig.skipAnimations;
  MotionGlobalConfig.skipAnimations = true;
  try {
    // committed at once, so the picture is in the page before it is copied, however busy the page is
    flushSync(() =>
      root.render(
        <StageCtx.Provider value={ctx}>
          <Comp cfg={cfg} beat={0} />
        </StageCtx.Provider>,
      ),
    );
    for (let i = 0; i < 3; i++) await frame();
  } finally {
    if (--painting === 0) MotionGlobalConfig.skipAnimations = skipBefore;
  }
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext('2d');
  const svgs = [...host.querySelectorAll('svg')].filter((svg) => !svg.parentElement?.closest('svg'));
  for (const svg of svgs) {
    const copy = svg.cloneNode(true);
    copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    copy.setAttribute('width', String(w));
    copy.setAttribute('height', String(h));
    copy.removeAttribute('class');
    const img = new Image();
    const xml = new XMLSerializer().serializeToString(copy);
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`;
    try {
      await img.decode();
      g.drawImage(img, 0, 0, w, h);
    } catch {
      // a layer that cannot be drawn as an image leaves its card empty rather than failing the scene
    }
  }
  root.unmount();
  host.remove();
  const cut = cutEdges(canvas, w, h);
  const texture = new CanvasTexture(canvas);
  texture.generateMipmaps = true;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.anisotropy = 4;
  return { texture, w, h, cut, empty: svgs.length === 0 };
}

/**
 * Which sides of a painting run off the edge of its card [left, right, top, bottom] (1 where they do): there
 * the card cuts the paint off, and the stage roughens the cut. A painting that ends inside its card keeps
 * its own edge (the far edge of a floor meeting a wall stays where it was painted).
 */
function cutEdges(src, w, h) {
  // the four edges are copied onto two small canvases kept for reading, so the painting itself (soon a
  // texture) is never read back
  const read = (cw, ch, draw) => {
    const c = document.createElement('canvas');
    c.width = cw;
    c.height = ch;
    const g = c.getContext('2d', { willReadFrequently: true });
    draw(g);
    return g.getImageData(0, 0, cw, ch).data;
  };
  const share = (data, from, count, step) => {
    let n = 0;
    for (let i = 0; i < count; i++) if (data[(from + i * step) * 4 + 3] > 24) n++;
    return n / count > 0.04 ? 1 : 0;
  };
  try {
    const cols = read(2, h, (g) => {
      g.drawImage(src, 0, 0, 1, h, 0, 0, 1, h);
      g.drawImage(src, w - 1, 0, 1, h, 1, 0, 1, h);
    });
    const rows = read(w, 2, (g) => {
      g.drawImage(src, 0, 0, w, 1, 0, 0, w, 1);
      g.drawImage(src, 0, h - 1, w, 1, 0, 1, w, 1);
    });
    return [share(cols, 0, h, 2), share(cols, 1, h, 2), share(rows, 0, w, 1), share(rows, w, w, 1)];
  } catch {
    return [1, 1, 0, 0];
  }
}
