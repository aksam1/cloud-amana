import { describe, expect, it } from 'vitest';
import { TOUR } from './tour.js';

describe("the draft's tour of what is new", () => {
  it('lists the four pieces in order, each with a title, a line and an address', () => {
    expect(TOUR.map((t) => t.id)).toEqual(['timeline', 'abodes', 'pyramid', 'mirror']);
    for (const t of TOUR) {
      expect(t.title).toBeTruthy();
      expect(t.line).toBeTruthy();
      expect(t.href).toMatch(/^(#\/|\/preview\/)/);
    }
  });
});
