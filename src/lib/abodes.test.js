// The Two Abodes page's rules (docs/ABODES-BLUEPRINT.md), checked on every run of `npm test`.
import { describe, expect, it } from 'vitest';
import { ABODES, ayat, cardSources, DEPTHS, expandRef, FIRE, GATES, hadithById, PARADISE, STOPS, stopById, wayBackOf } from './abodes.js';
import { H, PLACES, W, wrap } from '../components/AbodesDiagram.jsx';

const LEVELS = [...PARADISE, ...FIRE];

// Every piece of wording on the page that comes from the data (the Arabic names and the file's own note aside).
function strings(node, path = '') {
  if (typeof node === 'string') return [{ path, text: node }];
  if (Array.isArray(node)) return node.flatMap((x, i) => strings(x, `${path}[${i}]`));
  if (node && typeof node === 'object') return Object.entries(node).flatMap(([k, v]) => (k === '_note' || k === 'ar' ? [] : strings(v, path ? `${path}.${k}` : k)));
  return [];
}

describe('the names on either side', () => {
  it('ranks nothing but what the sources place: al-Firdaus the highest, the seven gates and the lowest depths', () => {
    for (const l of LEVELS) expect(l, l.id).not.toHaveProperty('rank');
    expect(PARADISE[0].id).toBe('firdaus'); // the one placing a sahih hadith gives: the highest
    expect(ABODES.paradise.hundred.hadith).toEqual(['bukhari-7423']);
    expect(GATES.refs).toEqual(['15:43-44']);
    expect(DEPTHS.refs).toEqual(['4:145']);
    expect(new Set(LEVELS.map((l) => l.id)).size).toBe(14);
    // no name is tied to the lowest depths, or to a gate
    for (const l of FIRE) expect(JSON.stringify(l), l.id).not.toMatch(/4:145|15:4[34]|lowest|gate/);
  });

  it('says with every name what leads there and what the Quran says of it, each with its verses', () => {
    for (const l of LEVELS) {
      for (const part of ['leads', 'says']) {
        expect(l[part]?.line, `${l.id}.${part}`).toBeTruthy();
        expect(l[part].refs?.length, `${l.id}.${part}.refs`).toBeGreaterThan(0);
      }
      expect(l.named?.length, `${l.id}.named`).toBeGreaterThan(0);
      expect(l.name && l.en, l.id).toBeTruthy();
    }
  });

  it('shows a way back with every name of the Fire, and the lowest depths their own (4:146)', () => {
    for (const l of [...FIRE, DEPTHS]) {
      const w = wayBackOf(l);
      expect(w.line, l.id).toBeTruthy();
      expect(w.refs.length, l.id).toBeGreaterThan(0);
    }
    expect(wayBackOf(DEPTHS).refs).toEqual(['4:146']);
    expect(ABODES.paradise.mercy.hadith).toContain('bukhari-6463');
  });

  it('walks the page top to bottom: the Throne, Paradise, the ground between, the gates, the names, the lowest depths', () => {
    expect(STOPS).toHaveLength(18);
    expect(STOPS[0].id).toBe('throne');
    expect(STOPS[8].id).toBe('between');
    expect(STOPS[9].id).toBe('gates');
    expect(STOPS[17].id).toBe('depths');
    expect(STOPS.map((s) => s.index)).toEqual(STOPS.map((_, i) => i));
  });
});

describe('sources', () => {
  const allRefs = [ABODES.opening.ref, ...LEVELS.flatMap((l) => l.named), ...STOPS.flatMap((s) => cardSources(s.id).refs)];
  const allHadith = STOPS.flatMap((s) => cardSources(s.id).hadith);

  it('has the text of every verse it cites on file (none shown as pending)', () => {
    for (const ref of allRefs) expect(ayat(ref).every(Boolean), ref).toBe(true);
  });

  it('cites only sahih hadith that are on file', () => {
    expect(allHadith.length).toBeGreaterThan(0);
    for (const id of allHadith) {
      const h = hadithById(id);
      expect(h, id).toBeTruthy();
      expect(h.grade, id).toMatch(/^Sahih/);
    }
  });

  it('never shows the same ayah or saying twice in one pop-up', () => {
    for (const s of STOPS) {
      const { refs, hadith } = cardSources(s.id);
      const each = refs.flatMap(expandRef);
      expect(new Set(each).size, `${s.id}: ${each.join(' ')}`).toBe(each.length);
      expect(new Set(hadith).size, s.id).toBe(hadith.length);
    }
  });

  it('cites the hadith that names the Throne above al-Firdaus without the narrator’s doubt (7423, not 2790)', () => {
    expect(ABODES.throne.hadith).toEqual(['bukhari-7423']);
    expect(JSON.stringify(ABODES)).not.toContain('bukhari-2790');
  });
});

describe('wording', () => {
  const lines = strings(ABODES);

  it('never speaks of a test, a score, or the reader’s own level or place', () => {
    const banned = /\b(test|tests|exam|quiz|score|scores)\b|\byou will\b|\byour level\b|\byour place\b/i;
    for (const { path, text } of lines) expect(text, path).not.toMatch(banned);
  });

  it('writes God, never Allah (the Muslim view swaps the name), and never puts a paraphrase in God’s mouth', () => {
    for (const { path, text } of lines) {
      expect(text, path).not.toMatch(/\bAllah\b/);
      expect(text, path).not.toMatch(/\b(God|He) says\b|\bsays: ["“]?(My|Me|I)\b/);
    }
  });

  it('says once that the names are in no order, and that only God knows where anyone will be', () => {
    expect(ABODES.orderNote).toMatch(/in no order/);
    for (const { path, text } of lines) expect(text, path).not.toMatch(/scholar/);
    expect(ABODES.closing).toMatch(/Only God knows/);
  });
});

describe('the diagram', () => {
  it('draws every place inside the picture, al-Firdaus above and the lowest depths below, and no name over another', () => {
    expect(PLACES.map((p) => p.id).sort()).toEqual([...LEVELS.map((l) => l.id), 'gates', 'depths'].sort());
    expect(W).toBe(400);
    const y = Object.fromEntries(PLACES.map((p) => [p.id, p.y]));
    for (const p of PLACES) {
      expect(p.x - p.w / 2, p.id).toBeGreaterThanOrEqual(0);
      expect(p.x + p.w / 2, p.id).toBeLessThanOrEqual(W);
      expect(p.y, p.id).toBeGreaterThan(0);
      expect(p.y, p.id).toBeLessThan(H);
      if (p.side === 'paradise' && p.id !== 'firdaus') expect(y.firdaus, p.id).toBeLessThan(p.y);
      if (p.side === 'fire' && p.id !== 'depths') expect(y.depths, p.id).toBeGreaterThan(p.y);
      for (const q of PLACES) if (p !== q && Math.abs(p.y - q.y) < 40) expect(Math.abs(p.x - q.x), `${p.id} and ${q.id}`).toBeGreaterThanOrEqual((p.w + q.w) / 2);
    }
  });

  it('sets a long name on two lines that fit its room', () => {
    for (const p of PLACES) for (const name of [stopById[p.id].name, (stopById[p.id].entry.en || '').split(',')[0]]) for (const l of wrap(name, p.w, 14.5)) expect(l.length * 14.5 * 0.52, `${p.id}: ${l}`).toBeLessThanOrEqual(p.w);
  });

  it('has a stop for every id the page can open', () => {
    for (const s of STOPS) expect(stopById[s.id]).toBe(s);
  });
});
