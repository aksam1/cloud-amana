import { describe, expect, it } from 'vitest';
import { isMissingFile, reloadForNewVersion } from './lazyPage.js';

const memory = () => {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
};

describe('a page file missing after a release', () => {
  it('is told apart from a mistake inside a page', () => {
    expect(isMissingFile(new TypeError('Failed to fetch dynamically imported module: https://x/assets/Worth-abc.js'))).toBe(true);
    expect(isMissingFile(new TypeError('error loading dynamically imported module'))).toBe(true); // Firefox
    expect(isMissingFile(new TypeError('Importing a module script failed.'))).toBe(true); // Safari
    expect(isMissingFile(new Error('Unable to preload CSS for /assets/x.css'))).toBe(true);
    expect(isMissingFile(new TypeError("Cannot read properties of undefined (reading 'id')"))).toBe(false);
  });

  it('reloads once, and not again straight after, so it can never loop', () => {
    const store = memory();
    let reloads = 0;
    const reload = () => (reloads += 1);
    expect(reloadForNewVersion({ now: 1_000, store, online: true, reload })).toBe(true);
    expect(reloadForNewVersion({ now: 5_000, store, online: true, reload })).toBe(false);
    expect(reloads).toBe(1);
    expect(reloadForNewVersion({ now: 60_000, store, online: true, reload })).toBe(true); // a later release
    expect(reloads).toBe(2);
  });

  it('never reloads offline, or where storage is refused', () => {
    let reloads = 0;
    const reload = () => (reloads += 1);
    expect(reloadForNewVersion({ now: 1, store: memory(), online: false, reload })).toBe(false);
    const refusing = { getItem: () => null, setItem: () => { throw new Error('refused'); } };
    expect(reloadForNewVersion({ now: 1, store: refusing, online: true, reload })).toBe(false);
    expect(reloads).toBe(0);
  });
});
