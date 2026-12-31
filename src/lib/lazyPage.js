// Pages load on demand (React.lazy). Each release gives the page files new names, and the old ones are gone
// from the server: a tab opened before the release, or a page the worker saved from the old version, asks
// for a file that no longer exists, and the page could not be opened. The reader would have to reload.
//
// So when a page's file is missing and the device is online, the app reloads by itself, once: the reload
// fetches the new version's page, which names the new files. If the file is still missing straight after
// (a server that has not caught up yet), the reader sees the calm "could not be opened" page, never a loop.
// Offline, nothing reloads: the "not saved on this device yet" page says what to do.
import { lazy } from 'react';

const KEY = 'amanah:reloaded-for-missing-file';
const QUIET_MS = 30_000; // one reload by itself in this long, at most

/** Is this the browser's error for a page file that could not be fetched (not a mistake in the page itself)? */
export function isMissingFile(error) {
  const text = String(error?.message ?? error ?? '');
  return /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Unable to preload CSS|ChunkLoadError|Loading chunk .* failed/i.test(
    text,
  );
}

/**
 * Reload once to fetch the new version. Returns true when the page is about to reload.
 * `now`, `store`, `online` and `reload` can be given in tests.
 */
export function reloadForNewVersion({
  now = Date.now(),
  store = typeof sessionStorage === 'undefined' ? null : sessionStorage,
  online = typeof navigator === 'undefined' ? true : navigator.onLine !== false,
  reload = () => window.location.reload(),
} = {}) {
  if (!online || !store) return false;
  try {
    const last = store.getItem(KEY);
    if (last !== null && now - Number(last) < QUIET_MS) return false;
    store.setItem(KEY, String(now));
  } catch {
    return false; // storage refused (a private window): no reload, so it can never loop
  }
  reload();
  return true;
}

/** React.lazy, but a missing file after a release reloads the page once instead of failing. */
export function lazyPage(load) {
  return lazy(() =>
    load().catch((error) => {
      if (isMissingFile(error) && reloadForNewVersion()) return new Promise(() => {}); // keep the loader up until the reload
      throw error;
    }),
  );
}

/** The same for the files Vite loads ahead of a page (its styles and shared parts). */
export function listenForMissingFiles() {
  if (typeof window === 'undefined') return;
  window.addEventListener('vite:preloadError', (event) => {
    if (reloadForNewVersion()) event.preventDefault();
  });
}
