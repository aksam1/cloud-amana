import { describe, expect, it } from 'vitest';
import ayahs from '../data/ayahs.json';
import hadith from '../data/hadith.json';
import first from '../data/worth-first.json';
import { FACTORS, FIRST, ORDERED, SECTIONS, START, VERDICTS, answeredCount, appraise, asked, carryOn, factorById, lineFor, nextOpen, scoreOf, signed, verdictText } from './worth.js';

const pick = (chooser) => Object.fromEntries(FACTORS.map((f) => [f.id, f.options.findIndex((o) => o.verdict === chooser(f.options.map((x) => x.verdict)))]));
const best = pick((v) => [...v].sort((a, b) => VERDICTS[b].points - VERDICTS[a].points)[0]);
const worst = pick((v) => [...v].sort((a, b) => VERDICTS[a].points - VERDICTS[b].points)[0]);

describe('worth', () => {
  it('stands every line on verses and sahih sayings that are on file', () => {
    for (const f of FACTORS) {
      expect(SECTIONS.map((s) => s.id)).toContain(f.section);
      expect(f.options.length).toBeGreaterThanOrEqual(2);
      if (f.curious) expect(f.curious.options).toHaveLength(f.options.length);
      expect(f.sources.length).toBeGreaterThan(0);
      for (const s of f.sources) {
        if (s.hadith) expect(hadith[s.hadith]?.grade, s.hadith).toMatch(/^Sahih/);
        else expect(ayahs[s.ref].en, s.ref).toContain(s.en ?? ayahs[s.ref].en);
      }
    }
  });

  it('never promises or threatens an outcome after death', () => {
    const ours = JSON.stringify(FACTORS.map((f) => [f.label, f.ask, f.why, f.options, f.curious])).toLowerCase();
    for (const banned of ['paradise', 'jannah', 'hell', 'jahannam']) expect(ours).not.toMatch(new RegExp(`\\b${banned}\\b`));
  });

  it('adds what God loves and takes away only what He refuses, and shows every line', () => {
    expect(appraise({}).total).toBe(START.points);
    const high = appraise(best);
    const low = appraise(worst);
    expect(high.total).toBeGreaterThan(START.points);
    expect(high.counts).toMatchObject({ disliked: 0, hated: 0, answered: FACTORS.length });
    expect(low.total).toBeLessThan(START.points);
    expect(low.total).toBeGreaterThanOrEqual(0);
    expect(low.counts.hated).toBeGreaterThan(0);
    for (const r of [high, low]) expect(r.total).toBe(START.points + r.sections.flatMap((s) => s.lines).reduce((n, l) => n + l.points, 0));
  });

  it('counts a blank, or anything that is not an answer, as nothing', () => {
    expect(appraise({ sincerity: 9, anger: '0', unknown: 1 }).total).toBe(START.points);
    expect(answeredCount({ sincerity: 0, anger: 3, nothing: 1 })).toBe(1);
    expect(lineFor(factorById('anger'), {})).toMatchObject({ index: null, points: 0, say: 'Not answered' });
  });

  it('matches the answer to the wording of its source', () => {
    expect(lineFor(factorById('quarrel'), { quarrel: 2 })).toMatchObject({ points: -100, say: 'God hates this' });
    expect(lineFor(factorById('sincerity'), { sincerity: 2 })).toMatchObject({ points: -60, say: 'He does not accept it' });
    expect(lineFor(factorById('patience'), { patience: 0 })).toMatchObject({ points: 100, say: 'God loves this' });
  });

  it('rewords for someone exploring without changing what is counted', () => {
    const prayer = factorById('prayer');
    const curious = asked(prayer, 'curious');
    expect(curious.ask).not.toBe(prayer.ask);
    expect(curious.options.map((o) => o.verdict)).toEqual(prayer.options.map((o) => o.verdict));
    expect(asked(prayer, 'muslim')).toBe(prayer);
  });

  it('writes the adjustment with its sign', () => {
    expect([signed(1000), signed(-60), signed(0)]).toEqual(['+1,000', '−60', '0']);
  });
});

describe('the one-minute set, then the rest', () => {
  const words = (f, mode) => {
    const q = asked(f, mode);
    return [q.ask, ...q.options.map((o) => o.text)].join(' ').split(/\s+/).length;
  };
  const quick = ORDERED.slice(0, FIRST);

  it('asks every question once, the quick ten first', () => {
    expect(ORDERED).toHaveLength(FACTORS.length);
    expect(new Set(ORDERED.map((f) => f.id)).size).toBe(FACTORS.length);
    expect(first.total).toBe(FACTORS.length);
    expect(quick.map((f) => f.id)).toEqual(first.first);
    expect(FIRST).toBe(10);
  });

  it('can be read in about a minute, in either view (silent reading runs near 240 words a minute)', () => {
    for (const mode of ['muslim', 'curious']) expect(quick.reduce((n, f) => n + words(f, mode), 0), mode).toBeLessThanOrEqual(230);
  });

  it('touches every part of the count, and none of it is about what the sources call most hated', () => {
    expect(new Set(quick.map((f) => f.section)).size).toBe(SECTIONS.length);
    // the basic score leaves that row out
    expect(quick.flatMap((f) => f.options).some((o) => o.verdict === 'hates')).toBe(false);
  });

  it('moves on to the next question without an answer, shows the score after the ten, and never asks twice', () => {
    expect(nextOpen({})).toBe(1);
    expect(nextOpen({ truth: 0, anger: 1 })).toBe(3);
    expect(nextOpen({}, FIRST)).toBe(null); // the tenth answered: the score
    const ten = Object.fromEntries(quick.map((f) => [f.id, 0]));
    expect(nextOpen(ten)).toBe(null);
    expect(carryOn(ten)).toBe(FIRST + 1);
    // one skipped among the ten waits until the rest are answered
    const { giving, ...nine } = ten;
    expect(carryOn(nine)).toBe(FIRST + 1);
    const all = Object.fromEntries(ORDERED.map((f) => [f.id, 0]));
    delete all.giving;
    expect(carryOn(all)).toBe(ORDERED.findIndex((f) => f.id === 'giving') + 1);
    expect(carryOn({ ...all, giving })).toBe(null);
  });

  it('carries the ten into the whole score', () => {
    const ten = Object.fromEntries(quick.map((f) => [f.id, 0]));
    expect(scoreOf({})).toBe(0);
    expect(scoreOf(ten)).toBe(840);
    expect(scoreOf({ ...ten, promises: 0 })).toBe(940);
  });
});

describe('the exploring voice', () => {
  it('tells a ruling about God as what Islam says, and leaves the Muslim wording alone', () => {
    expect(verdictText('God loves this', 'curious')).toBe('Islam says: God loves this');
    expect(verdictText('Pleases Him', 'curious')).toBe('Islam says: God is pleased');
    expect(verdictText('He does not accept it', 'curious')).toBe('Islam says: God does not accept it');
    for (const plain of ['Nothing added', 'Nothing taken', 'On the way', 'Not answered']) expect(verdictText(plain, 'curious')).toBe(plain);
    expect(verdictText('God loves this', 'muslim')).toBe('God loves this');
  });

  it('rewords every question that speaks of the reader\'s own faith, without changing what an answer counts', () => {
    const assumes = /For God|thank God|with God|of Him|God's sake|back to God|pray for them/;
    for (const f of ['sincerity', 'gratitude', 'trust', 'love', 'return', 'parents'].map(factorById)) {
      const q = asked(f, 'curious');
      expect(`${q.ask} ${q.options.map((o) => o.text).join(' ')}`, f.id).not.toMatch(assumes);
      expect(q.options.map((o) => o.verdict), f.id).toEqual(f.options.map((o) => o.verdict));
    }
  });
});
