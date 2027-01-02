// The hundred hadith places: the list holds together, every hadith has its place, and every place can be built.
import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GROUPS, HUNDRED, placeAt, source, speaker } from '../lib/hundred.js';
import { Place } from './engine.js';
import animals from './scenes/animals.js';
import home from './scenes/home.js';
import mosque from './scenes/mosque.js';
import road from './scenes/road.js';
import sea from './scenes/sea.js';
import signs from './scenes/signs.js';
import sky from './scenes/sky.js';
import trees from './scenes/trees.js';
import water from './scenes/water.js';
import work from './scenes/work.js';

const SCENES = { water, sea, trees, animals, road, sky, home, mosque, work, signs };

describe('the list of a hundred', () => {
  it('holds a hundred different hadith, ten in each group', () => {
    expect(HUNDRED).toHaveLength(100);
    expect(new Set(HUNDRED.map((h) => h.id)).size).toBe(100);
    expect(new Set(HUNDRED.map((h) => h.title)).size).toBe(100);
    expect(GROUPS).toHaveLength(10);
    for (const g of GROUPS) expect(g.hadith, g.id).toHaveLength(10);
  });

  it('takes them from Sahih al-Bukhari and Sahih Muslim only, and says where each one is', () => {
    for (const h of HUNDRED) {
      expect(['Sahih al-Bukhari', 'Sahih Muslim'], h.id).toContain(h.collection);
      expect(h.number, h.id).toMatch(/^\d+[a-z]?$/);
      expect(h.id).toMatch(new RegExp(`^${h.collection === 'Sahih Muslim' ? 'muslim' : 'bukhari'}-${parseInt(h.number, 10)}[a-z]?$`));
      expect(source(h)).toContain(`${h.collection} ${h.number}`);
      expect(h.who, h.id).toBeTruthy();
    }
  });

  it("never gives a Companion's own words as the Prophet's ﷺ", () => {
    for (const h of HUNDRED) {
      if (h.by === 'companion') expect(speaker(h), h.id).toBe(`${h.who} told`);
      else expect(`${speaker(h)} ${h.lead || ''}`, h.id).toContain('ﷺ');
    }
  });

  it('finds a hadith by its address, and says so when there is none', () => {
    expect(placeAt('bukhari-528')).toBe(0);
    expect(placeAt('bukhari-0')).toBe(-1);
  });
});

describe('the places', () => {
  it('has one for each hadith and no other, each with its still', () => {
    for (const g of GROUPS) expect(Object.keys(SCENES[g.id]).sort(), g.id).toEqual(g.hadith.map((h) => h.scene).sort());
    for (const h of HUNDRED) expect(existsSync(new URL(`../assets/hundred/${h.theme}-${h.scene}.webp`, import.meta.url)), h.id).toBe(true);
  });

  it.each(GROUPS)('builds every place in "$title", light enough for a phone', ({ id, hadith }) => {
    for (const h of hadith) {
      const place = new Place(7);
      SCENES[id][h.scene](place);
      const solid = [...place.parts, ...place.waters, ...place.veils];
      const triangles = solid.reduce((n, q) => n + q.data.count / 3, 0);
      expect(triangles, h.scene).toBeGreaterThan(1000);
      expect(triangles, h.scene).toBeLessThan(145_000);
      // the words that hang in it: one to four, short enough for a phone
      expect(place.marks.length, h.scene).toBeGreaterThan(0);
      expect(place.marks.length, h.scene).toBeLessThan(6);
      for (const m of place.marks) expect(m.text.length, m.text).toBeLessThan(40);
      // and nothing in it lies nowhere
      for (const q of solid) {
        const at = new Float32Array(q.data.verts.buffer ?? q.data.verts);
        let whole = true;
        for (let i = 0; i < at.length; i += 6) if (!Number.isFinite(at[i] + at[i + 1] + at[i + 2])) whole = false;
        expect(whole, h.scene).toBe(true);
      }
    }
  }, 30_000);
});
