import data from '../pyramid/abodes.json';
import ayahs from '../data/ayahs.json';
import hadith from '../data/hadith.json';

/*
 * The Two Abodes page's data, read from src/pyramid/abodes.json (plan and rules: docs/ABODES-BLUEPRINT.md).
 * This module stays small on purpose: it reads ayahs.json directly instead of src/lib/story.js (about 1 MB).
 */

export const ABODES = data;

/** "23:1-9" → ["23:1", …, "23:9"]. The same rule as story.js, kept here so this page never loads the story. */
export function expandRef(ref) {
  const m = /^(\d+):(\d+)(?:-(\d+))?$/.exec(String(ref));
  if (!m) return [String(ref)];
  const [, s, a, b] = m;
  if (!b) return [`${s}:${a}`];
  return Array.from({ length: +b - +a + 1 }, (_, i) => `${s}:${+a + i}`);
}

/** The ayat of a ref, each { surah, ar, en } or null while it is not on file. */
export const ayat = (ref) => expandRef(ref).map((r) => ayahs[r] || null);
export const hadithById = (id) => hadith[id] || null;

/** The names, in no order: only al-Firdaus, the highest (Bukhari 7423), stands first. */
export const PARADISE = data.paradise.levels;
export const FIRE = data.fire.levels;
/** What the Quran does place in the Fire: its seven gates (15:44) and its lowest depths (4:145). */
export const GATES = data.fire.gates;
export const DEPTHS = data.fire.depths;

/**
 * Every stop on the page, top to bottom: the Throne, al-Firdaus and the other names of Paradise, the ground
 * between the two, then the Fire: its gates, its names and its lowest depths. ↑ and ↓ in the pop-up walk this list.
 */
export const STOPS = [
  { id: 'throne', side: 'throne', name: data.throne.title, entry: data.throne },
  ...PARADISE.map((l) => ({ id: l.id, side: 'paradise', name: l.name, entry: l })),
  { id: 'between', side: 'between', name: data.between.title, entry: data.between },
  { id: GATES.id, side: 'gates', name: GATES.title, entry: GATES },
  ...FIRE.map((l) => ({ id: l.id, side: 'fire', name: l.name, entry: l })),
  { id: DEPTHS.id, side: 'depths', name: DEPTHS.title, entry: DEPTHS },
].map((s, index) => ({ ...s, index }));

export const stopById = Object.fromEntries(STOPS.map((s) => [s.id, s]));

/**
 * A stop's name for the reader. The Muslim view keeps the Quran's own names (Al-Firdaus, Jahannam); someone exploring
 * reads the English meaning first (the part before any comma: "Hell, the Fire's general name" is "Hell").
 */
export const stopName = (stop, mode) => (mode === 'curious' && stop.entry?.en ? stop.entry.en.split(',')[0] : stop.name);

/** The way back shown with a name of the Fire: its own (the lowest depths' 4:146), or the one they all carry. */
export const wayBackOf = (level) => level.wayBack || data.fire.wayBack;

/** Every verse ref and hadith id one pop-up shows, in order (a ref must never appear twice on one card). */
export function cardSources(id) {
  const s = stopById[id];
  if (!s) return { refs: [], hadith: [] };
  const e = s.entry;
  const refs = [];
  const hs = [];
  const add = (x) => {
    if (!x) return;
    refs.push(...(x.refs || []));
    hs.push(...(x.hadith || []));
  };
  if (s.side === 'throne') {
    add(e);
    refs.push(e.note.ref);
  } else if (s.side === 'between') {
    e.items.forEach(add);
  } else if (s.side === 'gates') {
    add(e);
  } else if (s.side === 'depths') {
    add(e);
    add(wayBackOf(e));
  } else {
    add(e.leads);
    add(e.says);
    if (s.side === 'paradise') add(data.paradise.mercy);
    else add(wayBackOf(e));
  }
  return { refs, hadith: hs };
}
