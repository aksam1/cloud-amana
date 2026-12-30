import { describe, expect, it } from 'vitest';
import { sceneById } from './story.js';
import { AGES, EVENTS } from './timeline.js';

describe('the story of time', () => {
  it('opens a real scene from every event that has one', () => {
    for (const [id, , , , , , scene] of EVENTS) if (scene) expect(sceneById[scene], `${id} opens ${scene}`).toBeTruthy();
  });

  it('keeps every event in a known age, and the ages in order', () => {
    const order = Object.keys(AGES);
    let last = 0;
    for (const [id, age] of EVENTS) {
      const at = order.indexOf(age);
      expect(at, `${id} has an age`).toBeGreaterThanOrEqual(0);
      expect(at, `${id} keeps the ages in order`).toBeGreaterThanOrEqual(last);
      last = at;
    }
  });

  it('writes God, never a picture of a person, and leaves the Final Messenger unopened', () => {
    for (const [id, age, title, , line, more, scene, pic] of EVENTS) {
      expect(`${title} ${line} ${more}`, id).not.toMatch(/\bAllah\b/);
      if (age === 'messenger') expect([scene, pic], id).toEqual([null, null]);
    }
  });
});
