// A hundred sahih hadith, each with the place it speaks of (src/hundred): the list, its ten groups, and how each one
// is introduced. The words live in src/data/hundred.json; the places are drawn by src/hundred/scenes/<group>.js.
import data from '../data/hundred.json';

export const HUNDRED = data.hadith;
/** The ten groups, in order, each with its hadith. */
export const GROUPS = data.themes.map((t) => ({ ...t, hadith: HUNDRED.filter((h) => h.theme === t.id) }));

export const placeAt = (id) => HUNDRED.findIndex((h) => h.id === id);

/** The place opened last in this visit, so the list comes back to it. Kept in memory only: nothing is stored. */
export const visit = { last: null };

/**
 * Whose words follow. A Companion's own words are never given as the Prophet's ﷺ; a lead that already says who is
 * speaking needs no line above it.
 */
export function speaker(h) {
  if (h.by === 'companion') return `${h.who} told`;
  if (!h.lead) return 'The Prophet ﷺ said';
  return h.lead.includes('ﷺ') ? '' : 'The Prophet ﷺ told this';
}

/** Where it stands in the collections, and who it came through. */
export const source = (h) => `${h.collection} ${h.number}${h.also ? `, also ${h.also}` : ''}${h.by === 'prophet' ? `. Told by ${h.who}` : ''}`;
