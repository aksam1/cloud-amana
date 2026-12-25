import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ayah, chapterScenes, expandRef } from '../lib/story.js';
import { useMode } from '../lib/words.js';
import { Icon, Rule, SourceBadge } from './Ornaments.jsx';

/**
 * The parchment chronicle: the scene's narration inks in line by line as the beats play,
 * with the full ayat one tap away. Opening the ayat pauses the cinematic (the player reads
 * `ayahOpen`), so nobody is rushed while reading scripture. `onTop` hears how far up the screen it
 * reaches, so a verse in the lower third can sit just above it.
 */
export function Chronicle({ scene, lines, open, onToggle, ayahOpen, onAyah, onTop, lift = 84, hidden = false }) {
  const refs = (scene.ayahs || []).flatMap(expandRef);
  const { mode } = useMode();
  const inChapter = chapterScenes(scene.chapter);
  // someone exploring reads "verses"; the Muslim view keeps the Arabic words
  const [one, many] = mode === 'curious' ? ['verse', 'verses'] : ['ayah', 'ayat'];
  const box = useRef(null);
  useEffect(() => {
    const el = box.current;
    if (!el || !onTop) return undefined;
    const measure = () => {
      const stage = el.offsetParent?.getBoundingClientRect();
      if (stage) onTop(Math.round(stage.bottom - el.getBoundingClientRect().top));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    el.addEventListener('transitionend', measure); // it rose or settled (`lift`) without changing size
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
      el.removeEventListener('transitionend', measure);
    };
  }, [onTop]);
  return (
    // `lift` (px): how far up a phone held upright sets it, clear of the transport below (from sm up they sit side by side).
    // `hidden`: the scene's title card is showing; it goes at once and fades back in, keeping its size (so `onTop` holds).
    <div ref={box} data-chronicle style={{ '--lift': `${lift}px` }} aria-hidden={hidden || undefined} className={`${hidden ? 'invisible opacity-0' : 'opacity-100'} pointer-events-auto absolute bottom-[var(--lift)] left-3 right-3 z-30 transition-[bottom,opacity] duration-300 sm:bottom-6 sm:left-[max(24px,env(safe-area-inset-left))] sm:right-auto sm:w-[400px] short:bottom-2 short:left-[max(8px,env(safe-area-inset-left))] short:w-[min(50vw,430px)]`}>
      <AnimatePresence initial={false} mode="wait">
        {open ? (
          <motion.section
            key="open"
            aria-label="Chronicle"
            className="parchment ruled cartouche thin-scroll max-h-[min(44vh,calc(100dvh-var(--lift)-96px))] overflow-y-auto px-5 pb-4 pt-4 shadow-[0_20px_50px_-15px_rgba(0,0,0,.8)] sm:max-h-[52vh] short:max-h-[43vh] short:px-4 short:pb-2 short:pt-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35 }}
          >
            <header className="flex items-start gap-3">
              {/* where it is from stands above the title, not beside it: on a phone a title squeezed beside the badge
                  broke into one word a line. Sideways (short) they share a row, where height is what is scarce */}
              <div className="min-w-0 flex-1 short:flex short:items-start short:gap-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 short:order-2">
                  <span className="font-body text-[0.95rem] italic leading-tight text-ink-soft short:hidden">Scene {inChapter.findIndex((s) => s.id === scene.id) + 1} of {inChapter.length}</span>
                  <SourceBadge source={scene.source} />
                </div>
                <h2 className="mt-1 text-balance font-display text-[1.08rem] font-semibold leading-tight text-ink short:mt-0 short:min-w-0 short:flex-1">{scene.title}</h2>
              </div>
              <button type="button" onClick={onToggle} className="-mr-2 -mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink-soft hover:bg-black/5" aria-label="Fold the chronicle away">
                <Icon name="chevron" className="h-4 w-4" />
              </button>
            </header>

            <div className="mt-2 space-y-1.5 font-body text-[1.06rem] leading-snug" aria-live="polite">
              {lines.length === 0 && <p className="italic text-ink-soft/80">The words appear here as the scene plays.</p>}
              {lines.map((line, i) => (
                <motion.p key={line} initial={{ opacity: 0, filter: 'blur(3px)' }} animate={{ opacity: i === lines.length - 1 ? 1 : 0.6, filter: 'blur(0px)' }} transition={{ duration: 1 }} className="text-ink">
                  {line}
                </motion.p>
              ))}
            </div>

            {(refs.length > 0 || scene.notes?.length > 0 || scene.art?.length > 0) && (
              <>
                <Rule className="mx-auto my-3 h-3 w-40 text-[#7a5a2e] short:hidden" />
                <button type="button" onClick={onAyah} aria-expanded={ayahOpen} className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-md px-1 py-1.5 text-left hover:bg-black/5">
                  <span className="font-body text-[1.02rem] font-semibold text-ink">
                    {refs.length ? `The full ${refs.length === 1 ? one : `${many} (${refs.length})`}` : 'Sources'}
                    {refs.length > 0 && (scene.notes?.length > 0 || scene.art?.length > 0) && ' and sources'}
                  </span>
                  <span className="flex items-center gap-2 font-body text-[0.92rem] italic text-ink-soft">
                    {ayahOpen ? 'paused while you read' : ''}
                    <Icon name="chevron" className={`h-4 w-4 transition-transform ${ayahOpen ? 'rotate-180' : ''}`} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {ayahOpen && (
                    <motion.div key="ayat" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden">
                      <div className="space-y-4 pb-1 pt-2">
                        {refs.map((ref) => {
                          const a = ayah(ref);
                          if (!a) return null;
                          return (
                            <article key={ref}>
                              <div className="font-body text-[0.95rem] italic text-ink-soft">
                                {a.surah}, {ref}
                              </div>
                              <p lang="ar" className="quran mt-1 text-[1.5rem] text-ink">
                                {a.ar}
                              </p>
                              <p className="font-body text-[1rem] leading-snug text-ink">{a.en}</p>
                            </article>
                          );
                        })}
                        {[
                          ['notes', 'From tradition (hadith and classical narrations)'],
                          ['art', 'Artistic choices'],
                        ].map(
                          ([key, label]) =>
                            scene[key]?.length > 0 && (
                              <div key={key} className="rounded-md border border-[#8a6a4e]/40 bg-[#5a3d22]/5 p-3">
                                <div className="mb-1 font-body text-[0.95rem] italic text-ink-soft">{label}</div>
                                <ul className="list-disc space-y-1 pl-4 font-body text-[0.98rem] leading-snug text-ink">
                                  {scene[key].map((n) => (
                                    <li key={n}>{n}</li>
                                  ))}
                                </ul>
                              </div>
                            ),
                        )}
                        {refs.length > 0 && <p className="font-body text-[0.85rem] italic text-ink-soft">Translation: Sahih International.</p>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </motion.section>
        ) : (
          <motion.button
            key="closed"
            type="button"
            onClick={onToggle}
            className="parchment cartouche flex max-w-full items-center gap-3 px-4 py-2.5 text-left shadow-[0_12px_30px_-12px_rgba(0,0,0,.8)]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            aria-label="Open the chronicle"
          >
            <Icon name="book" className="h-4 w-4 shrink-0 text-ink-soft" />
            <span className="truncate font-body text-[0.98rem] italic text-ink">{lines.at(-1) || scene.title}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
