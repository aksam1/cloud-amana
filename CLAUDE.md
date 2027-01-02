# Amanah: working notes for Claude

An Islamic story app (Vite 8, React 19, motion, Tailwind 4, three/R3F). Each scene is a JSON file in
`src/story/chapters/c<N>/`; the campaign map is the main navigation. It is published as an
artifact (shared publicly: anyone with the link can open it) at https://claude.ai/artifact/HRp6qy5JJwz6rBJGtARwLq. Chapters arrive as pasted briefs; the
`chapter` skill (`.claude/skills/chapter/SKILL.md`) is the step-by-step workflow for turning one into scenes.

## Content rules (never break these)

- Allah is never depicted, in any form, symbol or light.
- Prophets appear only as figures of steady light, far away or from behind. No faces, ever.
- Every ayah is cited in Arabic and English. English is Sahih International, verbatim; `…` marks a gap.
  Quran text is never typed into a scene: it comes from `src/data/ayahs.json` by word range
  (`ref` + `ar`). Run `npm run words -- 11:58` to see the indexes; it fetches missing ayat (from
  api.alquran.cloud, which the environment's network policy must allow). If they cannot be fetched, the
  verse beat holds its shot with `"pendingVerse": { "ref", "place" }` (the checker warns) until
  `npm run verses` fills it (a `"part"` note marks part of an ayah, whose `ar`/`en` are then chosen by
  hand); never stand in other text or another edition.
- A scene's `arabic` title is plain Arabic, never a Quran phrase (the checker rejects it).
- Imagined details and tradition/hadith details are labelled in the scene's `art` list.
- No music and no instruments. Sound beds are synthesized wind, water, crowds and voices without words.
- No violence or suffering on screen: lights simply go out.
- Narration (`say`) is plain English for non-Muslims (God, not Allah, in narration), 2–4 per scene.
- Crowd scorn is drawn as jagged strokes, letters as single shapes: never invented words.

## Commands

```
npm run dev                 # localhost:5210 (preview name "amanah" in ../.claude/launch.json)
npm run words -- 26:128-130 # Arabic word indexes + Sahih English (fetches into ayahs.json)
npm run scene -- 5 49 id "Title" --gl   # scaffold a scene (drop --gl for a 2D scene)
npm run check               # verbatim English, Arabic ranges, titles, layer types, sound names
npm run prompts             # regenerate docs/ image prompts from scenes' imagePrompt
npm run publish             # build + deploy/index.html + the files map for the artifact
npm run verses              # turn each beat's pendingVerse into its verse once the ayat are fetched
```

## Numbering, inserting scenes, and the pages between stories

- Scene `order` runs through the whole story (on screen a scene shows its place in its chapter), so it must stay whole and
  sequential. To insert a scene, give it a fractional order (e.g. `96.5`) and then renumber: the generators'
  `tools/generators/renum.py` sorts by (chapter, order), renames files `s<NN>-<id>.json`, rewrites each
  chapter's part ranges and records id → order in `order.json` (which the generators read). Without it,
  do the same by hand: renumber, rename, and fix `parts` `from`/`to`.
- The scene JSON in `src/story/` is the source of truth. Several generators in `tools/generators/` are
  older than later hand edits (running `s01_06.py` once brought back an old Creation scene). After running
  any generator, `git diff --stat src/` and keep only the scenes you meant to change (`git checkout --`
  the rest).
- Each chapter.json carries a `bridge` { when, where, line: [names], text: [paragraphs] }: the page between
  stories shown before the chapter's first scene (`src/components/Bridge.jsx`) and under "Before this
  story" on the map. Keep it plain, say which chapter it follows on from, and give Bible names in
  passing (Musa, known as Moses). Generators must keep it (write chapter.json without dropping `bridge`).
  Every card's text lives in `tools/generators/bridges.py` (edit there, then `python tools/generators/bridges.py`),
  and a whole card stays under about 80 words, counting its labels, the lesson's "Watch for" line and Begin.
- Chapter 18, Stories of Wisdom (map stop `wisdom`), holds stories whose time is uncertain or that sit
  outside the line of prophets (the Cave, Dhul-Qarnayn, the two gardens, the owners of the garden, Saba's dam,
  the town of the messengers, the hundred years, Luqman, the town by the sea (the Sabbath-breakers, 7:163-166)
  and the boy and the trench (85:4-11 with the hadith in Sahih Muslim)). Its lessons have five parts: the
  last two are these two stories (lesson keys are `chapter:part` by index, so new parts always go at the end).
- Ayyub's oath (38:44) closes his story in chapter 10, and Isa's return (43:61 and the hadith of the white
  minaret) opens the major signs in chapter 20, shown as light coming down at dawn, never a figure.
- Chapter 19 (the Final Messenger ﷺ) is **paused, not written**: its scenes depend on the owner's decision
  about how the Prophet ﷺ is shown, which has not been made. Do not write chapter 19 without it. Its
  chapter.json is a placeholder with three parts and no `from`/`to`.
- Chapters 20 and 21 are written and are the end of the chronicle: 20, The Signs of the Hour (map stops
  `minor` and `major`, five scenes), and 21, The Day of Judgment (map stop `judgment`, seven scenes). Neither
  chapter shows a person's form (Isa's return is only light coming down at dawn): they are the Quran's own pictures of the end, made of sky, earth, light and
  stillness. Their generator is `tools/generators/c20_21.py`; their docs are `docs/CHAPTER-20-SIGNS.md` and
  `docs/CHAPTER-21-JUDGMENT.md`.

## Two views and lessons

- The reader picks a view on the title screen (`prefs.mode`: `muslim` or `curious`, switchable any time;
  labels live in `src/lib/words.js` `MODES`). Scenes and verses are identical in both. The Muslim view shows
  "Allah" where narration uses "God" as His name (`inMode`, case-sensitive, leaves "the God of Musa", "your
  God", "god", "gods" alone), adds the dua step and the weekly action. Keep writing "God" in `say`.
- Lessons are data in `src/story/lessons/c<N>.json` (not chapter.json: the generators rewrite that), one per
  part: `watchFor`, `questions` [{q, options, answer, replay {scene, beat}}], `lesson` {text, curious, ref},
  `carry` {title, ref}, `reflect` {muslim, curious}, `act`. Verses by `ref` only, never typed; write "God".
  `npm run check` validates them. `src/lib/lessons.js` loads them; `src/components/Lesson.jsx` is
  `#/lesson/<chapter>/<part>?then=<route>`, **offered** (never opened by itself) at the end of a part not yet learned:
  "Take the short lesson" beside the way on, and hands-free play waits while it is offered. A lesson left there
  waits on Progress ("Lessons waiting for you", `lessonsWaiting()` in pyramid.js: the part's last scene, read from
  the scene file names, is `seen` and the lesson is not `learned`).
  "See the moment again" plays `#/scene/<id>?beat=n&back=<lesson>` and returns to the lesson.
- A lesson (or a unit file) may carry `"see": { "label", "to" }`: one more door at its end (the Last Day unit and
  chapter 21's lesson lead to the two abodes). Data only.
- Progress: `learned`, `answers` and the private `journal` in `src/lib/store.js` (localStorage only).
  Every part with scenes (chapters 1–18 and 20–21, 55 parts) has a lesson; each `carry` is a short Quranic dua, by ref.

## The Pyramid of Righteousness (the home page)

- Built from the owner's blueprint (hadith of Jibril: Islam base, Iman middle, Ihsan peak). Its page is
  `#/pyramid`; `#/` is the home page (see "Weigh your deeds" below). The chronicle's old title page is gone (`Title.jsx` deleted 25 Nov 2026): `#/chronicle` opens the Journey
  page (`#/story`), and the Messengers unit is the chronicle itself. Routes:
  `#/pyramid/placement`, `#/pyramid/result`, `#/pyramid/progress`, `#/unit/<id>?step=`.
- Data only, no code changes to add content: `src/pyramid/units.json` (levels, units, `chapterUnits` =
  the unit each chapter's last scene links to), `placement.json` (10–15 reflection questions per path,
  `muslim`/`nonmuslim`; scale 0–4 or scenarios), `units/<id>.json` (one lesson path: story → choice →
  teaching → check → reflection; `sabr.json` was the prototype; all 16 written units each play a chronicle story: allah = Ibrahim's search,
  shahadah = the cave, salah = Tuwa, zakat = the owners of the garden, sawm = Maryam, hajj = raising the House,
  angels = the khalifah, books = the tablets, lastday = the hundred years, qadr = Musa and al-Khidr, ikhlas = the
  two offerings, shukr = the ant, tawakkul = the sea, humility = Iblis's refusal, character = Yusuf forgives;
  Messengers is the chronicle itself), `config.json` (DEFAULT
  weights 70/15/15, placement threshold, the disclaimer). Hadith come only from `src/data/hadith.json` by
  id, like verses from ayahs.json; `status: "draft"` shows "Awaiting scholar review" until checked. All 28 are
  still drafts, but on 18 Nov 2026 each was checked against sunnah.com's English (reference points to the right
  hadith, wording keeps its meaning; recorded in each entry's `checked`). That is not a scholar's review: only set
  `status: "reviewed"` (and `reviewedBy`) after one.
- Never: a "test"/"exam" (the checker rejects the words in pyramid data), predicting anyone's afterlife,
  leaderboards or comparisons, shaming copy. The disclaimer shows on the landing, placement, result,
  progress and unit-result screens. Scores are private (localStorage); Progress has "Delete my data".
- Engine: `src/lib/pyramid.js` (placement result, unit meters, level progress, overall, current level).
  Messengers' meter = history lessons learned ÷ the parts that have scenes (`from` set; 55 today), so it can reach 100%. A unit retaken keeps its best meter.
- Story steps play chronicle scenes with `?back=<unit>&until=<last scene>` and return to the unit.

## The journey and its safety nets

- One story spine (20 Nov 2026): chapters → parts → scenes, with each part's lesson as a checkpoint on the same
  path. One menu everywhere (`src/components/Nav.jsx`: Home · Journey · Explore · Progress; the Journey tab keeps the id
  and address `story`; old ids such as `pyramid`, `map`, `paths`, `abodes` light Explore through `UNDER`). `#/story`
  (`StoryPage.jsx`, "Your journey") is the guide's whole sequence on one page, in `STEPS` order: "Getting started" (the
  view, How Amanah works), then each chapter's parts: scenes, the lesson (locked until the part's last scene is seen or
  the guide reaches it, then "Take the lesson"), and what follows it (`stepsAfterLesson`: places to see, pyramid
  lessons). One row is lit: "You are here" (the guide's step) or, with the guide closed, "Up next" (the story's next
  scene); a quiet second mark says where the story was left or where the guide waits. `journey.test.js` checks that no
  step is missing from the page. `#/explore` (`Explore.jsx`) holds the
  other doors (calendar, map, paths, pyramid, two abodes, guide), none of them a step on the story's path. `#/stories` still
  drops the reader straight back into the story where they left it.
- **The guide: one path through everything, in order** (25 Nov 2026; the owner wanted the whole journey linear, with
  the freedom to close it and resume it). `src/lib/journey.js` holds `STEPS`: the view, How Amanah works, then for each
  story part its scenes, its lesson, and the pyramid lessons that replay it (`virtual:unit-index` in vite.config.js
  reads each unit's `story`, so a new unit joins by itself). Each place is shown once where the story makes sense of
  it: the pyramid after part 1, the two abodes after chapter 1, the map after the second chapter, Paths after the
  third. A step is done by the reader's real progress, however they got there (`isDone`); How Amanah works counts as
  done for anyone who is not a `newcomer`, and the view for anyone who has `begun` (discover.js), so an old reader is
  never sent back to either, nor shown "Begin your journey".
- The guide stores two things, `journey: { at, off }` in store.js: `at` is the step it stands at, `off` is closed.
  `nextStep(state)` is the first step from `at` not yet done. `skipStep` moves one on, `closeGuide` / `resumeGuide`
  only flip `off`, so it always picks up where it was; `aheadOfGuide` offers "go on from where you are in the story"
  (`jumpTo`) to a reader who has run ahead. `#/next` (`Next.jsx`) redirects to the next step (the end page when every
  step is done); lessons come back through `?then=/next`. Nothing in the guide opens a page by itself.
- **The order must be visible, not only followed** (the owner could not see it when only the button changed).
  `Rail.jsx` draws the steps around the reader as one line of light (`stepsAround`: the step just done, the one they
  are at, lit, and the next; names from `stepName`), on Home under the story's button, in the guide's card and on How
  Amanah works' last step. It is a list, never a control: the button beside it does the step and "See every step" opens the
  Journey page. The card on the Journey page leaves it out (`Shell guide="plain"`), since the page shows every step.
- Where the reader meets it: the story's button on Home (`fromGuide` in Pyramid.jsx; a step left half done keeps
  "Continue …"; Home does not close it), and, each with its own way to close it, `GuideBar.jsx` on the pages that pass `guide` to `Shell`, on the pyramid and on
  the two abodes (× with an Undo, and "Skip this step"; on the abodes it sits above the diagram), the end of a part in the scene player (`stopAfter`: take it, skip it
  or close it; hands-free play waits), a unit's Done panel, and the pill at the foot of the map (action only on phones).
  Closed, it is offered back on Journey and a unit's end (`ResumeGuide`), on Begin ("Follow the guide again") and
  by the switch in Settings ("Guide me, one step at a time"). `stopAfter` only speaks for a scene in the guide's own
  part: someone watching elsewhere goes on as the story does.
- On a phone held upright the chronicle rises clear of the scene player's buttons when they grow (ScenePlayer's
  ResizeObserver → Chronicle's `lift`).
- `src/lib/journey.test.js` checks the order and the rules; `tests/e2e/linear.e2e.js` closes the guide in each place
  and picks it up again.
- Places open as the story reaches them (`src/lib/discover.js`, 20 Nov 2026): a newcomer's menu is Home · Journey; the
  first scene opens the map (and so Explore) and Progress; the Garden (the first path stop) opens Paths; a lesson,
  placement, unit or draft opens the pyramid; the end of chapter 1, any chapter 20+ scene or the Last Day unit opens
  the two abodes. `earned(state)` is that rule; `opened()` adds `found` (store.js: a place visited, or shown by the
  guide, stays open) and `prefs.unfold === false` (Settings, "Reveal places as I go", off shows everything). It is
  disclosure, never a lock: every address works, Explore lists the rest under "Still ahead" with how each opens and
  "Open it now", and the guide opens what it shows. A place newly open is said once: a gold dot on its menu tab
  (Nav, named "…, something new"), "New" on its Explore card, and `Unveiled.jsx` on the Journey page ("Newly open in
  Explore: …", × puts it away), all cleared by `markFound`. Each door's "Opens …" line lives in `DOORS`; keep it true
  when a rule changes. `tests/e2e/journey.e2e.js` ("places open as the story reaches them") walks it.
- Where the reader is comes from one place: `storyResume(state)` in `src/lib/sceneIndex.js` (the last scene if
  unfinished, else the next unseen after it, else the first unseen). Home's "Continue the story", the Journey page and
  Progress all use it; `sceneIndex.js` reads only the light `virtual:scene-index`, never story.js.
- Scenes are numbered within their chapter on screen ("Scene 3 of 19", `placeOf`/`chapterScenes`); the next-scene
  button says "Next: <title>". Roman numerals remain only for chapters.
- Progress leads with one number (scenes watched, with the lessons taken under it). The pyramid card says "You are
  climbing" only once the reader has placed or lit the peak; before that it offers "Find where to begin".
- Never send anyone to an unwritten unit: `playable()` in pyramid.js; placement recommends playable units
  only (`startReady` false → the result explains). Unfinished units keep a draft (`drafts` in store.js) and
  the home page shows "Continue where you left off" (`recent`). A crash shows a recovery card (App.jsx).
- Pages load on demand; the home page must not import `src/lib/story.js` (about 1 MB): pyramid.js reads
  only the chapter files, and only the *names* of the unit files (a lazy glob); Unit.jsx loads their content.
  Measured: 144 KB compressed JS on first load with all 16 units written (was 319 KB). Nor may it import
  `src/data/ayahs.json` (about 280 KB): a page quoting one verse imports `virtual:ayah/<ref>` (vite.config.js
  `ayahPick`), which inlines that one ayah from the same file at build time and fails the build if it is missing.
- `npm test` (vitest: engine, placement never dead-ends, wording), `npm run e2e` (Playwright journeys on
  phone and desktop, including one that walks all 15 new units to the end; locally
  `CHROME_PATH=/usr/bin/google-chrome npm run e2e`), `npm run verify` (check +
  test + build). GitHub Actions runs all of it on every push (`.github/workflows/ci.yml`). Add a journey
  test whenever a new flow ships.

## Site basics (from the November 2026 audit)

- `src/lib/site.js`: `SITE_URL` (change it when the site gets its own address), `MAKER` and `CONTACT` (empty until the
  owner gives them; the About page shows a plain "will be added here" line meanwhile, as the owner asked), `quranLink(ref)`, `share()`, `download()`.
- `#/about` (`About.jsx`): purpose, sources, review status, privacy, the disclaimer. Any unknown address shows
  "That page does not exist" (router `missing`), never the start screen. Keep the About page true when things change
  (for example once hadith are reviewed, or if visitor counts are ever added).
- A verse still waiting for its text is never replaced: scenes show `PendingCaption` (reference + link to quran.com) and
  hold at most 6 s (`PENDING_MS`); units and lessons show the same link. Nothing is pending today (all 240 verse
  moments, 78 unit refs and 102 lesson refs show their text); the fallback stays for new refs.
- A finished unit offers `nextUnit()` (first playable unit after it not yet completed) as its main button.
- Fonts are bundled (`src/fonts.css`, @fontsource): nothing loads from Google. Add a weight there before using it.
- `short:` is a Tailwind variant for a phone turned sideways (landscape, under 500 px tall). Check new screens with it.
- `publish.mjs` writes `<html lang>`, the icon (inline), and Open Graph tags; `og:image` waits for the site's own address.
- `Stage.jsx` is not dead code: `GLStage` draws overlays and `flat` painters through it, and the painters make the cards.
- Sharing lives on a unit's end screen, Progress and About (not in the scene player: it covered the chronicle on phones).

## Story first, paths and the sky (10 Nov 2026)

- Story first: `#/begin` asks for a view (the home page no longer links it; How Amanah works and the guide do). A newcomer then takes
  How Amanah works (it can be skipped at once, see "Finding your way"), whose last step hands over to the guide's path
  with the story sound switch beside it ("That is all you need", then "Watch the story", `FIRST_STORY` in site.js); anyone
  else following the guide goes straight on to `#/next`. Only with the guide closed does Begin ask "Where would you
  like to start?": the story, "Follow the guide again", how Amanah works, or a look around. Nothing plays until chosen.
  `#/begin/next` (where the first scene once ended) only redirects to `#/next`. The reflection questions live on the
  pyramid page (`#/pyramid`, "Find where to begin"), never forced first.
- Paths (`src/data/paths.json`, `Paths.jsx`, `#/paths`, `#/path/<id>`): new doors into existing scenes (women,
  creatures, dreams, prayers). A stop plays `from`..`to` with `?back=/path/<id>&until=<to>` and is "watched" when the
  story's own `seen` has its scenes. Lines only restate what those scenes' narration says. Add a path as data only.
- The sky (`Sky.jsx`, on Progress): one star per story lesson (`STORY_PARTS`) and per pyramid lesson, lit when finished.
  It counts no days and has no streak: the owner does not want a daily tracker. Keep any new "score" of this kind
  (what has been understood, never when or how often).
- Hadith: only sahih (the owner's rule). `hadith.json` entries carry `grade` (must begin "Sahih"; the checker and a
  unit test enforce it) and, outside Bukhari and Muslim, `gradedBy`. Look the grade up before adding one; a hasan
  hadith is not used (Tirmidhi 2517, "tie it and rely upon Allah", was removed and the tawakkul lesson rewritten
  around the hadith of the birds).
- `tiny:` is a Tailwind variant for a small phone held upright (under 700 px tall); the start screen uses it.
- Little text on screen (the owner's rule, 12 Nov 2026): a screen says its point in a line and gives detail only when
  asked. Teaching pages open with two cards, the first one's verse or saying shown, the rest behind "Read the
  verse" / "Show N more"; Progress folds each level's lessons; About is one line per subject (`<details>`). Write new
  screens the same way: aim for under about 80 words before any tap, and never add an explaining paragraph by default.

## The look (first impression)

- **The home page is "Weigh your deeds"** (`Home` in Pyramid.jsx, the owner's design, 2 Jan 2027: "maximize the user
  attention and get them started up in the first 5 seconds", "as smooth and simple as possible"). Its first screen has
  one thing to do: the headline, "A one-minute look at your own deeds." (never a look at where anyone stands with
  Allah: only He knows that), one glowing button (`.btn-poster.glow`, `weighNow`: Start, Carry on: n of 10, See your
  score), and at the foot the disclaimer (only Allah knows anyone's heart) and "Or see the stories". Add nothing else to
  that screen. Everything else is one scroll down: the
  story (its button is the guide's next step or "Continue the story", with the line of steps), five doors (`Doors.jsx`,
  the calendar's the wide one),
  "Why it is called Amanah" (the Trust, 33:72, and `TrustVerse`), and Guide, Settings, About, Privacy. The old
  opening, where the Trust's lines took 7 s to arrive, is gone.
- **The quiz behind it** (`Worth.jsx`, `src/lib/worth.js`): the first ten questions (`src/data/worth-first.json`) are
  the one-minute set, kept near 220 words by a unit test so "one-minute" stays true; one tap each, the next comes by
  itself (`QUICK_PAUSE`). Then a **basic score** that says it is a small look, and "Carry on: 20 more", where each answer
  shows its reason and its verse or saying. Answers are kept by question, so nobody answers twice. The score page lists
  every answer with its reason (`#/worth/why/<id>`) and leads on to the stories, the timeline, the pyramid and
  Progress, **never to the two abodes** (nothing may link a score to either). It stays a reflection: never say what
  anyone is worth to God. A visitor with no view chosen reads the Muslim wording there, since the home page says Allah.

- The poster's stills: `POSTER` in Pyramid.jsx (heavens, stars, sea, gourd), files in `src/assets/poster/`: `<id>-p.webp` (800×1000, for a phone held
  upright) and `<id>-l.webp` (1600×900, everything else). They are captured from the scenes themselves, canvas only
  with no captions, the same way as the scene previews (open `#/scene/<id>?beat=<n>&still` in a headless Chrome,
  take the still driver's own jpeg, save it as webp); a new still must keep the art rules (no prophet or figure lit
  in full). `usePoster` fetches only the first still; the rest join once it has loaded (or after 1.5 s), each held
  `POSTER_HOLD` (8 s) with a slow zoom, and it pauses while the tab is hidden.
- Where the still sits (`.poster` in index.css), so a subject never crosses a line of text: landscape draws it
  135% wide at `object-position: 50% 72%` so the subject stands beside the words; short landscape (`short:`, up to
  500 px tall) keeps it to the right 55% with a fade on its left; portrait is a band at the top, 44% of the screen,
  pinned by its foot and melting into the night (30% and the wide still under 700 px tall). It is part of the
  first screen and scrolls away with it; reduced motion gets `.poster.still` (no fades, no zoom).
- Buttons everywhere (`.hud-btn`, `.btn-gold`, `.btn-ink`, `.btn-poster`) are Cormorant 600 in sentence case, never
  tracked caps. `.btn-poster` is the home page's solid ivory one with an arrow. Under the first screen a
  returning scene reader sees the chapter, "scene n of N" and a thin progress bar with the story's button.
- Before changing any of it, check first visit and returning at 412×839, 375×812, 360×640, 844×390 and 1366×800:
  on phones the disclaimer must clear the tab bar, and a lit subject must never cross a line of text.
- The pyramid page is `#/pyramid`: one smooth sandstone pyramid at dusk (`Monument.jsx`: gilded courses split
  the three levels, each unit a round seal: gold = can be opened today, a gold ring = its meter). Tapping a level
  zooms into it (`focus`, the SVG's viewBox animates; seals get their names; the other levels shade) and a pop-up
  brief (`Brief` in Pyramid.jsx, no scrolling) shows the level and its lessons as chips, or one lesson (its `brief`
  line in units.json) with Start and Learn more (the unit's teaching step; the map for Messengers). Close or Escape
  zooms out. Below 1024px the title steps aside while it is open so the pop-up never covers the level. Sky and dunes live on the page (`SKY`, `Dunes` in Pyramid.jsx); other pages pass
  `scenery` (default) for the monument's own glow. Pages after the home page share the night gradient.
- Arabic appears only in references (a verse or hadith being quoted, e.g. the title page's word from 33:72).
  No decorative Arabic in the UI: no Arabic logo, level, unit, scene or map titles (the data keeps `arabic`).
- Type: Cinzel only for the headline and stone names; Cormorant Garamond for everything else in sentence
  case. No tracked-caps eyebrows or "A · B" strings in new UI: use an italic Cormorant label or a comma.
- One button on the home page's first screen (the quiz), and one for the story under it: the guide's next step while it
  is on; with the guide closed, Continue … (returning) or the next unit (placed). The view choice is never asked there.
- Every page after the start screen shares one header: "Amanah" (home) left, the menu right (`Shell` in
  Pyramid.jsx, `Frame` in Unit.jsx). Progress shows the monument, a card per level (rows open their unit), the
  story-lesson count, and "Your private notes" (the `journal`, hidden until asked, each with an Open link).
  An axe-core WCAG 2 A/AA scan of home, pyramid (and its pop-up), placement, result, progress, a unit and a lesson
  came back clean; keep it that way (decorative meters are aria-hidden, tap targets 44 px).
- Phones get the menu as a bottom tab bar (`Nav.jsx`, fixed): every page using it needs `pb-28 sm:pb-6`. From `sm`
  up the pill hugs its tabs (`sm:w-max`) and sits at the right of whatever holds it.
- Story stills (`src/assets/previews/*.webp`, 800×450) are captured from the scenes: canvas-only screenshot of
  `#/scene/<id>?beat=n&still` in headless Chrome (hide everything but canvas). Every scene is a GL scene now.
- The published page (`scripts/publish.mjs` → deploy/index.html) must start with `<!DOCTYPE html>`.

## The 25 Nov 2026 review: names, targets and headers

- **Every page has a name** in the tab, history and bookmarks (`src/lib/title.js`): App.jsx sets `titleFor(route)` in a
  layout effect (so it runs before any page's effects), and a page that knows more calls `useTitle(name)` (a scene's
  title, a unit's, "The lesson: <part>", a path's). A new route needs a name in `NAMES`; `title.test.js` reads the route
  names from router.js, so a missing one fails. Every page has one `h1` (the scene player keeps an `sr-only` one with
  the scene's title while its title card is not showing; a lesson's "The lesson for chapter …" line is its `h1`).
- **44 px targets everywhere**, including the drawings. Map seals carry a transparent hit circle that grows as the map
  zooms out (`hit = clamp(24/zk, 40, 56)` design units) and labels keep about 14 px on screen; the overview's least zoom
  is 0.42, where neighbouring hit circles still never overlap. Monument seals are sized in screen pixels, capped at half
  the distance to their neighbour, with a level's band as the large target when zoomed out. The abodes' diagram
  courses are about 30 px tall on a phone (the whole diagram fits one screen), with "Begin the descent" as the 48 px
  way down through every level. Inline links inside a sentence are exempt (WCAG 2.5.8).
- The chronicle (`Chronicle.jsx` `hidden`) steps out of the way while the scene's title card or the bridge page shows.
- The same type rules reach the small labels: chronicle, captions, `SourceBadge`, the map's dossier and list, and the
  scene's top bar are italic Cormorant with commas, never tracked caps or "A · B" strings.
- **Security headers** (netlify.toml): a Content-Security-Policy naming only the site itself and Firestore's REST
  address (the counts), plus `X-Frame-Options: DENY`. Anything new that loads or sends from another address goes in
  the policy and on the privacy page in the same commit. It was checked by loading 19 pages of the build with the
  header added (no violations).
- `public/robots.txt` and `public/sitemap.xml` name `https://amanah-stories.netlify.app/` (one address: the router uses
  hashes); change them with `SITE_URL`. `index.html` has a `<noscript>` page with its own background.
- `npm run e2e:usage:chrome` runs the usage-counts journey with the installed Chrome. `out/` (old review stills) is
  ignored, not tracked.

## Reviewing scenes (do this for every beat)

- `#/scene/<id>?beat=n&still` holds the end of beat n (paused, camera where the beat ends).
- Add `&t=0.4` to hold walks, moves and reveals part way (a line of walkers mid-gate, a reveal half painted),
  with the camera part way along its move too. `&t=0` is where a beat begins: for a beat that opens a set,
  the opening framing seen through the dissolve; for beat 0, the scene's first framing. Check both.
- `#/sheet/<chapter>` is a contact sheet of every beat, desk and phone, with the caption panels' zones.
- The browser pane is usually hidden: WebGL stills still render (still mode advances frames by hand), but
  motion/CSS animations barely run there. Wait ~10–15 s after a full load; retry a blank screenshot.
- Scene JSON is not hot-reloaded: `location.reload()` after editing a scene file. Hash changes between beats
  of the same scene reuse painted cards and are fast.
- In DEV `window.__gl` is the R3F state (`__gl.scene`, `__gl.camera`, `__gl.advance(performance.now())`).

## Scene anatomy

- Layers: `{ "type": ..., "show": [from, to] | [[a,b],[c,d]], "at": { "2": {...per-beat overrides} } }`.
  Never name a layer option `at` (it is the per-beat override map).
- Beats: `dur`, `say`, `verse` ({ref, ar, place: "lower", en}), `ambient` (bed names), `sfx` ("gust" or
  `{ "name": "gate", "at": 12500 }`), `cam`, `world` (GL).
- Passages: `"ref": "89:6-8"`; `ar` omitted for whole ayat, or one range per ayah (`null` = whole ayah).
- Caption panels at lg (1024×768): chronicle bottom-left (x 228–697 design, y > ~630), verse panel
  x 725–1372, y ~490–724. During a verse beat keep the subject in the upper ~55% of the frame, or, when
  the subject stands on the floor (a room, a tent, a crowd), place the verse `"sky"` (top, centred, y
  ~100–400 px at 1024×768) and keep the subject in the middle band. The sheet outlines a pending verse
  as a medium-sized panel. To place things by numbers: a design point (x, y) on depth d stands at
  world (800 + (x−800)/d, 450 + (y−450)/d, 1000 − 1000/d); the vertical half-view is tan⁻¹ 0.45.

## Scale (keep things true to size)

- A person of 1.7 m stands 255 × depth design units tall (1 m = 150 × depth): at depth 0.24 about 61, at
  0.42 about 107. Size every prop the same way: a 1 m brazier (`s` ≈ 2 × depth), a 1.8 m well curb
  (`w` ≈ 270 × depth, `h` ≈ 135 × depth), a 2.6 m tent, a 2 m camel's hump (`animals` `size` ≈ 3.3 × depth),
  a sheep 0.9 m and a cow 1.4 m (per-pair `s`), a stall 2.2 m (`s` ≈ 3.44 × depth). A crowd's `size` is a
  person's height in design units at its depth, like `h`.
- To make a group read larger, bring the whole group nearer (higher depth) rather than enlarging one
  thing: Chapter 9's generator does it with a `zoom(k, cx, cy, …)` helper (depth × k, sizes × k, positions
  spread about (cx, cy) by k), which leaves the group where it was from the reference camera. Keep a near
  grass band in front of the group's new depth.

## The built world is true to its age (Nov 2026)

- The `town` painter (`src/layers/town.jsx`) has **eight grades**, one per period, and a scene's
  buildings must use the grade of its own century: `hut` (reed-and-branch domes, Adam's valley),
  `village` (low mud-brick, the early generations and Canaan), `town` (flat-roofed mud-brick with
  corner towers — Sumer, Madyan, Sodom), `city` (Egypt only: ochre limestone, terraces, pylon gates),
  `assyrian` (crenellated mud-brick on ziggurat platforms — Nineveh), `israelite` (dressed limestone,
  terraced roofs — Dawud and Sulayman), `galilaean` (low lime-plastered stone — Bethlehem and Galilee),
  `desert` (sun-dried brick, very low — Madyan). `city` is never a classical Greco-Roman town.
- `facade` (`src/layers/iram.jsx`) takes a `style`: `mudbrick` (default), `ashlar` (dressed stone with
  a chevron frieze and a stepped voussoir arch — Jerusalem), `pylon` (a battered Egyptian pylon),
  `brick` (the glazed Neo-Babylonian hall at Ur).
- `colonnade` (`src/layers/interiors.jsx`) takes `style: 'protoaic'` for the Jerusalem temple: a slender
  shaft, a carved capital, a stepped base.
- Walls are 4–9 m in their period, not 27–30 m: a wall of M metres at depth d is `h = M × 150 × d`.
  The two cliffs (c9 The Well, the cave's mouth in c18) are terrain and stay tall.
- The one table that drives all of this is `tools/gen/period.py`: it rewrites the scene JSON **and** the
  matching lines in `tools/generators/*.py`, because a generator re-run would otherwise undo the work.
  Chapters 4–7 have no generator, so their JSON is edited directly.
- Any scene whose architecture changed carries a line in its `art` list saying the look is imagined but
  the building forms are of that age. `tools/generators/chdoc.py` carries it into `docs/CHAPTER-*.md`.

## The map is a map of time, not of land (Nov 2026)

- `src/lib/mapWorld.js` builds the world from `timeline.json` alone: a single thread of light descends
  from a point of light at the top (the Creation) to the Hour at the bottom, and **the gap between two
  seals is the time between them**. The five eras are horizontal strata; the compass rose and the
  era-jump buttons are gone, replaced by a vertical era rail down the right edge.
- The dates come from each node's `date`; `fillDates` interpolates the undated ones in log space.
  `solveScale` fits the gaps to the world, so the shape of the ages is the shape of the map.
- `world.segs` must have an entry for every consecutive pair of nodes: `ScenePlayer.jsx` produces it
  and `CampaignMap.jsx` consumes it, and if one is missing the arrival path animation silently
  disappears. `src/lib/mapWorld.test.js` guards this.
- The map keeps everything it had: seal states, the dossier, the arrival ceremony (`?from=&arrive=`),
  the list dialog, pan/zoom, the frontier fog and the keyboard navigation.

## A real site: Netlify, installable, offline (Nov 2026)

- Netlify site `amanah-stories` builds every push to `claude/hopeful-volta-f4sesq` (https://amanah-stories.netlify.app).
  `netlify.toml` sets `VITE_TARGET=web`, which switches on the web-only parts (`IS_WEB` in `src/lib/pwa.js`): the
  service worker (`src/sw/sw.template.js`: network-first pages, cache-first hashed assets, old caches dropped), the
  install invitation (`InstallInvite.jsx`) and the mistake-report form (`ReportForm.jsx`, Netlify Forms). The artifact
  build leaves it unset and stays a single page with none of them. Never make the artifact depend on them.
- `#/settings` (view, install, keep the whole story offline, back up / restore / merge, delete), `#/privacy`, `#/end`
  (the end of the chronicle: counts, the closing verse 12:111, what is still open, the ways back), `#/report`.
- Backups: `exportState`, `validateBackup`, `mergeStates` in store.js are pure and tested. A merge is idempotent
  (merging the same backup twice changes nothing; a note joined from two devices does not grow again).
- The privacy page must stay exactly true: say what leaves the device and what the host sees (internet address,
  browser). Change it in the same commit as anything that sends data.
- `npm run e2e:chrome` / `e2e:offline:chrome` run the journeys with the installed Chrome (`tools/run-e2e*.cjs`).
  `tests/e2e/warm.js` opens the heavy pages once before the first test, and `expect` waits 15 s: the dev server is
  far slower than the built site, so "Loading" in a failure means the test server, not the app (measure on the build).

## The two abodes (Nov 2026)

- `#/abodes` (`Abodes.jsx`, `AbodesDiagram.jsx`, `abodes.css`, data `src/pyramid/abodes.json`, engine
  `src/lib/abodes.js`, plan `docs/ABODES-BLUEPRINT.md`). Two screens (the owner's design, 30 Dec 2026): first a diagram
  that fits one phone screen (the Throne as a labelled canopy, never God; 7 garden terraces widening down; the ground
  between; 7 Fire courses narrowing to the lowest depth), each level a button that scrolls to it; then one descent
  (Throne, gardens, between, Fire, way back), its sky colour and right-hand gauge following the reader, each level with
  a painted strip and "Read the sources" (verses in Arabic and English, sayings). `?at=<stop>` opens at that stop.
- Each level shows what the Quran names as leading there and what it says of the level, verses by `ref` only. The
  names are Quranic; their order is from later scholars, and the page says so once. Only Firdaus as highest is sahih.
- Punishment is shown only as verse text; the drawings stay abstract (stone, rock and a low glow, no figures, no shaped
  flames). The owner approved the descent's warm Fire strips on 30 Dec 2026.
  Every Fire card carries the way back (39:53 and 25:70; 4:146 for al-Hawiyah). No people are drawn in either abode,
  and nothing (a score, an answer, "you") ever links a reader to a level. Never predict anyone's place.
- The 100 grades of Paradise (blueprint §8) are shelved by the owner, not planned.
- Doors in: Explore (`#/explore`; the home page no longer links it; under "Still ahead" with "Open the two abodes
  now" until the story reaches it), the end page, the map's `judgment` stop (timeline.json `see`: { label, to }, a
  node's extra page, shown under its scenes), the end of the Last Day unit and of chapter 21's lesson (`see`), the
  guide and About. Doors out (its footer): the Day of Judgment story (`earth`..`sovereign` with `?back=/abodes`, whose
  last moment says "Back to the two abodes"), the Last Day unit, and the map opened at that stop (`#/map?at=judgment`;
  `?at=<node>` opens any stop's dossier). `tests/e2e/abodes.e2e.js` walks them.

## The Islamic calendar (Jan 2027)

- `#/calendar` (`Calendar.jsx`, `calendar.css`): one chosen day at a time, and everything follows it. The ring of the
  year (its hand, that day's moon and both dates), the month (a grid, with a light for each kind of day), the day
  (what it is and what it stands on), then the days ahead, what comes every week and month, and what happened when.
- **The dates** (`src/lib/hijri.js`) are the Umm al-Qura calendar's: month lengths for 1423 to 1500 AH (2002 to 2077),
  kept as bits, so the year and the day are right by themselves every year and with no connection. `hijri.test.js`
  checks them against the browser's own Umm al-Qura calendar. Before its range ends, lengthen the table; never fall
  back to arithmetic months. A month begins when its moon is seen, so the page says a date can move by a day, and the
  reader can match their masjid (`prefs.hijriShift`, -1, 0 or 1, on the device only).
- **What is on them** (`src/data/calendar.json`, read by `src/lib/calendar.js`): a day is marked only if a verse or a
  sahih hadith gives it (`calendar-hadith.json`, `ayahs.json` by ref). An event is dated only as far as its source
  goes: a weekday, a month or a year with nothing added. The owner's rule is "if unclear leave it out": the birthday on
  12 Rabi al-Awwal, 27 Rajab, the middle of Shaʿban and 17 Ramadan are not marked, and the page says so under "Days you
  may look for". A test keeps them off.
- Laylatul Qadr is always "it may be", on all five odd nights alike. A night belongs to the day after it, so nights
  say "from sunset" on the evening before, and the countdown (`due`) goes to that evening.
- Days when fasting is not allowed (`stop`, the light "No fasting") matter as much as the fasts: no voluntary fast may
  ever show on the two Eids or 11 to 13 Dhul-Hijjah. `calendar.test.js` walks thirty years of that.
- Nobody is drawn here, only the moon. Figures are lining ones (`.cal.cal *`): an old-style 11 reads as II.

## Finding your way: the guide, tips and sounds (Nov 2026)

- The owner's rule: never thrust a reader into anything; offer choices. Two things must not be confused: **the guide**
  (`journey.js`, the one path, see "The journey") and **How Amanah works** (`#/guide`, four things to try, its second
  step; once called "the short guide", which made two guides, so never call it a guide on screen except the footer link).
  The guide offers one next step and can be closed from every place it appears; with it closed, Begin asks where to
  start. A part's end offers its next step or lesson, and auto-advance waits whenever a choice is on screen.
  **One exception (owner, 20 Nov 2026): How Amanah works is required for newcomers.** `newcomer(state)` (discover.js: no
  `prefs.guide`, no `last`, nothing earned) is sent from Begin straight into `#/guide` once a view is chosen
  (`go('/guide', { replace: true })`, so Back does not loop). "Skip this" is on every step; skipping (which
  lands on the last step) or reaching it sets `prefs.guide` (`'skipped'` / `'done'`), after which it is an
  offer like every other door.
- How Amanah works teaches by doing (`Guide.jsx`, `TOUR`, 4 steps, then `start`): `moments` (a practice scene, night to
  morning: tap or click the picture, swipe or arrow keys), `verse` (open 33:72's Arabic from its reference,
  `virtual:ayah/33:72`), `lesson` (one question; a wrong answer says why), `menu` (the real menu's Journey is ringed with
  `.guide-spot`; Nav's `onSpot` makes that tap practice instead of leaving). Next appears only once a step is done;
  Previous keeps what was done. The last step, `start` ("That is all you need"), hands over to the guide's next step
  and says it can be closed whenever the reader likes. `?step=all` is every place on one page
  (`PLACES`, 8 entries, each with where it is and a way to open it; it opens them all via `markFound`), offered from
  the start step and, for anyone but a newcomer, under each step. Keep each place's `where` true when a place moves.
- Doors back in: Begin with the guide closed ("See how Amanah works"), the home page (a plain Guide link beside Settings, About and
  Privacy), Explore (always open), the scene player's help, Settings ("Finding your way") and About.
- First-visit tips: `Hint.jsx` (`<Hint id>`: Got it, Show me around, No more tips), remembered in `prefs.hints`
  (`dismissHint(id)`, `all` for every tip; the guide sets `guide`). Settings can turn them all back on. Place a
  tip in the flow or over open sky, never over a page's own controls. The map has one today.
- Tap sounds: `src/lib/taps.js` listens once for the whole app (main.jsx) and plays `ambience.tap(kind)`, a short
  synthesized click (noise, no instrument). `data-tap="tap|primary|on|off"` names a control's click, `data-silent`
  keeps one quiet; switches click on/off from their state before the press. Settings → Tap sounds (`prefs.taps`).
- Ambient beds clear when leaving a scene (App.jsx), and the map keeps a soft wind of its own, so its Sound switch
  (top right, its state written on it: "Sound on/off") is heard at once.
- `tests/e2e/guide.e2e.js` walks How Amanah works, the tips and the map's sound switch.

## Usage counts, the contact form and the privacy page (Nov 2026)

- The owner asked for usage data to improve the app, within US law. What was built is anonymous counts, not
  tracking: `src/lib/usageRules.js` (pure: the event whitelist `EVENTS`/`SHAPES`, `buildDoc`, `toFirestore`, the
  limits, `TTL_DAYS` 90) and `src/lib/usage.js` (the browser part: one tracker, sent on `pagehide` or when the page
  is hidden, by `sendBeacon` to Firestore's REST API, collection `ev`, one separate document per page-load part).
- A document holds exactly 13 fields (`app d dev err ev exp lang p pv ref ret sec v`): the day, a part number, the
  device kind, language, the referring host only, installed or not, a return bucket (new … 31d+, from
  `amanah:firstSeen`), seconds visible, routes opened, whitelisted events (ids and numbers only) and scrubbed errors.
  `firestore.rules` accepts only that shape, and nobody but the owner can read it.
- **Never sent**: the chosen view (`prefs.mode`, which says something about faith), reflections, placement answers,
  notes, anything typed, an email, any identifier or cookie. Add an event only as a new whitelisted shape in
  usageRules.js with ids or numbers, never free text, and update the Privacy page's list in the same commit.
- The gates, checked at every send: `USAGE_ON` (= the web build; the artifact build drops it all), the Firebase env
  keys, `trackingOff()` (Global Privacy Control or Do Not Track), `machineAddress()` (webdriver or localhost), and the
  reader's own switch (Settings, "Share anonymous usage counts", `prefs.usage === false`; turning it off also runs
  `forgetUsage()`), and in Europe the reader's yes (`needsChoice`, next section). `tools/build-web.mjs` strips every `VITE_USAGE_*` variable unless given `--test`, so the Netlify
  build can never carry `VITE_USAGE_TEST`, which lets a test browser on localhost send.
- `#/contact?kind=` (`Contact.jsx`, kinds in `src/lib/contact.js`: mistake, privacy, question, other) and `#/report`
  share `ReportForm.jsx`, posted to Netlify Forms (form `report`, declared in index.html). The owner must delete a
  message once it has been dealt with: the Privacy page promises it.
- `Privacy.jsx` reads `USAGE_ON` and `IS_WEB`: the artifact copy says only that it sends nothing and points to the web
  site (`WEB_SITE` in site.js). `PRIVACY_EFFECTIVE` (site.js) is the day it takes effect; change it with the page.
  Daily totals are not mentioned until the owner's roll-ups exist (the sign-in batch).
- Checks: `npm test` (usage.test.js, contact.test.js, buildFlags.test.js), `npm run e2e:usage` (a test web build in
  `dist-usage/`; sendBeacon is captured and Google's hosts are refused, so nothing is sent: it checks the 13 fields,
  that the view and typed text never appear, and that the switch and GPC send nothing). After deploying the rules,
  `node tools/rules-smoke.mjs --project=amanah-stories --key=<web key>` posts two real valid records (one as JSON,
  one as text/plain the way the app sends) marked `ref: 'rules-smoke'`, and checks the refusals.
- Live since 19 Nov 2026: rules published in the Firebase console, database `(default)` in nam5 (United States).
  Firestore's TTL policy needs the Blaze (billing) plan and the owner chose to stay on the free Spark plan, so the
  90-day deletion the Privacy page promises is done by a daily Apps Script job instead (next section). Spark also caps
  writes at 20,000 a day; past that, sends fail quietly until the next day (nothing is charged).

## Deleting the usage records (Nov 2026)

- The Google Apps Script project "Amanah usage clean-up" (owner's Google account, script.google.com, id
  `1vxZKNVRPQnsArPgosiVhJZ8lU-8mbRViKxavlqN3gZ3_lPu2XGqaBo2a`) deletes every `ev` record whose `exp` has passed. A
  time-driven trigger runs `dailyCleanup` once a day around 4 am New York time. It runs as the owner, with
  `ScriptApp.getOAuthToken()` and `X-Goog-User-Project: amanah-stories`, so there is no key or service account. Google
  emails the owner when a run fails (a failed delete throws on purpose).
- The source is `tools/cleanup/Code.gs` and `tools/cleanup/appsscript.json` (its three scopes: datastore,
  script.external_request, script.scriptapp). The editor at script.google.com holds a copy, so after any change paste
  both files there again and save. Code.gs must stay free of backticks, `${` and backslashes; they broke pasting
  through the editor's Monaco model.
- How a run works: runQuery for names only (`select __name__`, `exp < now`, oldest first, 500 a page), then
  batchWrite deletes. It stops at 18,000 a run (Spark allows 20,000 deletes a day) and stops at the first failed
  delete rather than looping on it. `tools/cleanup/cleanup.test.js` (part of `npm test`) runs this against a pretend
  Firestore.
- `setup()` is run once by hand: it replaces the daily trigger, then calls `selfTest()`. The self-test writes a record
  that expired an hour ago (`ref: 'cleanup-selftest'`), cleans up, and checks the record answers 404. It passed on
  19 Nov 2026 (`deleted: 1`, so nothing real had expired yet). Re-run `setup` after changing the scopes; Google will
  ask the owner to allow them again.
- Check it now and then: the project's Executions page lists each daily run and its log (`{"deleted":…}`). If the
  project ever moves to Blaze, a TTL policy on `ev.exp` can replace the job; keep one of the two running.

## Europe asks first, and the 1 Dec 2026 security and compliance fixes

- **Consent in Europe** (the owner's choice: "ask in Europe only"). `inConsentRegion(zone)` in usage.js: the device's
  time zone (`Intl…timeZone`, read on the device, never sent) starts with `Europe/`, is in `CONSENT_ZONES` (Cyprus,
  the Canaries, Ceuta, Madeira, the Azores, Iceland, the Faroes, Svalbard and the French overseas regions), or has no
  `/` or starts with `Etc/` (UTC: unknown, so ask). There, `needsChoice(prefs)` holds until `prefs.usageAsked` is
  true, and nothing is counted, sent or kept (`amanah:firstSeen` included) before a yes. `usage: true` in DEFAULTS is
  only a default, which is why `usageAsked` exists: European readers who had the default before 1 Dec are asked too.
- Where it is asked: `CountsChoice` in Guide.jsx, on How Amanah works' last step (`#/guide?step=start`), once, with
  "Yes, share counts" and "No thanks" identical in size and look (EDPB/CNIL: refusing must be as easy as accepting).
  Settings' switch answers it too (off with "Off until you turn it on." until then). Either answer sets `usageAsked`.
  Nothing else opens by itself (the owner's rule): the question lives inside the step a newcomer already takes.
- The tracker reads the visit facts lazily (`visit` may be a function) so nothing is written to the device before a
  yes, and `countFromNow()` → `tracker.restart()` drops the seconds that passed before it.
- Elsewhere nothing changed: on by default (legitimate interests), with the switch.
- Tests: usage.test.js ("a yes first, in Europe"), and `tests/e2e/usage.e2e.js`, whose project is pinned to
  `America/New_York` (CI runs in UTC, which asks first) while its Europe block uses `Europe/Berlin`.
- The same day: `firestore.rules` gained regex whitelists for `ev`, `pv` keys and `err` (kept in step with
  usageRules.js by `src/lib/rulesSync.test.js`) and locks `users/{uid}`; the unused `firebase` package was removed;
  the contact form caps the message at 2,000 characters and the email at 254. The rules must be published in the
  Firebase console by the owner to take effect.
- The privacy page now covers what GDPR Art. 13 asks (who is responsible, the basis for each use, US transfers with
  standard contractual clauses, retention, every right including objection, restriction and a copy, and complaint to
  a regulator), answers "within a month", and says a child's message is answered once and deleted.
  `docs/processing-record.md` is the Art. 30 record behind it (names no person); change both together.
  `docs/permission-saheeh-international.md` is the owner's draft asking the translation's publisher for permission.

## WebGL scenes (`"renderer": "gl"`, from Chapter 4)

- Design frame 1600×900, y down. The reference camera at Z = 1000 sees it exactly. A layer at parallax
  `depth` d stands at Z = 1000 − 1000/d, scaled 1/d, so it looks as painted until the camera moves.
- Camera `pos`/`look` are `[x, y, z]` with x, y in design units and z in world units (1000 = reference).
  `path` adds spline points; `ease` (inOut, out, in, linear); `focus` racks depth of field; `dur`, `cut`.
- Any 2D painter becomes a card (painted offscreen to a texture). Card options: `reveal` {dir, dur, delay}
  (brush-stroke paint-in), `move` {path: [[dx, dy, dz]…], dur, delay}, `fog` (0 for skies), `light`,
  `sat`, `tint` [colour, amount], `area` (what it paints), `ppu` (texture pixels per unit; raise it for
  cards the camera gets close to, keep width × ppu ≤ 4096). Changing a card's art in `at` crossfades it
  (time-lapse: palms withering, a pool drying).
- GL-native types: `light` (people of light: `pose` stand/walk/raise/reach/kneel/bow (prostration)/babe
  (an infant lying; give it `w` ~1)/gone, `path` with z for true 3D walks, `delay`, `w`, `bright`, `solid`,
  `kind: "flame"`, `kind: "bird"` (wings beat along its path, fold when it lands; `pos` is its middle),
  `kind: "ember"` (a figure of shadow in a smouldering glow of `color`: Iblis)),
  `crowd` (people or `kind: "army"`; `ground` for world-space bands; `y: [front, back]`; `out` puts lights
  out; `orbit` {center [x, z], radius [rx, rz], band, speed, half} circles a centre anticlockwise, with a
  "back" and a "front" half as two layers around what they circle, centre z on that card's plane;
  `kind: "angels"` stands columns of light in ranks or rings (orbit at speed 0); `bow` 1 bends them low in
  a wave toward `bowTo`), `dust` (`blend: "normal"` for smoke/sand), `ribbons`,
  `cloth` (`pole`, `tear`), `storm`, `sun` (the visible one streams god-rays), `heavens` (a living sky:
  per-beat `tod` [from, to, ms] hours run the sky through night, dawn, day and dusk; `star`, `moon`, `sun`
  {rise, set, x0, x1, peak} rise and set behind the hills; it drives the scene's light and haze while shown,
  so use it instead of a `sky` card; `tod` [from, to, ms, days] runs whole days past first; a body may be
  switched off with `null` — `"sun": null` gives a night sky with no sun, which is how chapters 20–21 do it;
  `sun.fold` 0–1 folds the disc inward with a bright seam (81:2); `moon.eclipse` swallows the moon's light
  leaving a cold rim), `fire`
  (ink-wash flame sheets: `pos`, `w`, `h`, `heat`; `cool` 0–1 eases it to calm silver-blue light over
  `coolDur`), `masonry` (a building of stone raised course by course on one plane: `pos` foot middle, `w`,
  `h`, `side` face receding to `horizon`, `courses`, `blocks`, `built` 0–1 or `build` [from, to, ms,
  delay], `door` {x, w, h, lift}, `robe` 0–1 black cloth with a gold band), `spring` (a pool welling up:
  `pos`, `r`, `squash`, `well` 0–1 or `rise` [from, to, ms, delay], `rim` 0–1 bank of sand), `cosmos` (the
  beginning: a `point` of light, `thread` of gold light, the joined `mass`, swirling `smoke`, `split` parting
  it with a burst ring, `skies` 0–7 shells of light, `stars`, molten `lava` below; `colors`/`gold`/`base` recolour
  it (ember for the jinn, violet for dreams, gold for the angels' court); a backdrop that eases between beats), `globe` (the earth's curve with
  every life a light on the land: `pos`, `r`, `r0`/`zoomDur`, `phase` appear/dark/gold).
- A card can `shatter` {delay, dur, spread, gravity, spin, floor, cols, rows} (usually set in `at` for the
  beat it breaks): it is cut into shards that fly, tumble and rest on the `floor` line; a negative `delay`
  shows it already broken, and a break from an earlier beat's `at` shows already fallen. A card's `move`
  can `rot` [x°, z°] to turn it over as it goes (both faces are drawn; it turns about the card's middle).
  A `move` set in an earlier beat restarts when a later beat is entered directly or held in a still:
  give the later beats its end state (`path: [[end]]`, `dur: 1`), as The Morning does.
- Overlays stay flat on screen above the 3D world: calligraphy, guidance, jeers, numerals, lightning,
  tint, particles, inkdrop, flash (`OVERLAY` in `src/gl/GLStage.jsx`). Position them where the subject appears
  for that beat's camera, and keep the camera still while they play. Any 2D painter marked `"flat": true` is
  drawn there too, live: a full-frame close-up whose own animation is the point (the pen writing, the needle
  stitching, the woodwork, the oven welling in chapters 2–3).
- Montage: a `set` layer groups a shot's layers, composed as if from the reference camera, and stands
  them `dx` across / `dz` along; a beat's `cam` with the same `dx`/`dz` frames it. Give each set a `show`
  range ending where the next set begins. Changing set dissolves: the stage waits (up to 3 s) until the
  new set is painted, snapshots the last frame and fades it over the new shot once that has been drawn,
  so nothing between the shots shows. Layers outside sets are shared backdrops (sky, sun, far dunes).
- World (scene `world`, beat `world` overrides, merged cumulatively): fog, fogNear, fogFar, light, rays,
  bloom, haze/hazeY (heat shimmer band), shake, dof, cycle {period, min} (days and nights flickering).

## Gotchas learned the hard way

- Colours in the GL stage are used exactly as written, like the painted cards' (`ColorManagement` is off in
  `GLStage.jsx`). Turning it back on darkens and oversaturates every hex colour (haze, glows, cloth, dust)
  against the paintings: a `#3a3a4a` haze came out near black.
- A card roughens its edges only where its painting runs off the card (checked when it is painted; sides
  always). A painting that ends inside its `area` keeps its own edge, so leave a few units of margin
  above a floor's far edge.
- A camera that moves in opens gaps between foreground cards onto whatever stands far behind (The Cloud
  looked through its roofs onto the dark base of the far dunes): hold such beats with `&still` and fill
  the gap with a card in between (there, a second plaza floor behind the roofs).
- Every material is compiled while the stage loads (`ReadyGate`); never rebuild the finishing passes per
  beat (a scene with god-rays in any beat keeps them, at weight 0 where a beat has none).
- A camera's `look` (and `pos`) y is not scaled by depth: to aim at something standing at design y on a
  card at depth d (z = 1000 − 1000/d), look at y' = 450 + (y − 450) × (1000 − z) / 1000.
- A card's own `fade` is a number (ms); a painter's `fade` word ("none", "out") is passed to the painter. The same
  for `light`: a number is the card's light, a word (a town's "left", the waves' highlight colour) the painter's.
- Thamud's land (`src/layers/hijr.jsx`): `outcrop` (sandstone with carved `homes`, lamps `lit`, a `rift`
  of light), `shecamel` (only as light; poses stand, walk, drink, kneel) and `well` (`trough`, `frame`).
- `animals` (`src/layers/creatures.jsx`) also draws `cow` and `leancow` (ribs showing: the king's dream); for
  standing herds give single-point paths, `fade: "none"` and an `area`, as the camels do.
- `ears` (creatures.jsx) draws stalks of grain (`n`, `x0`, `x1`, `y`, `h`, `state` green or dry); `balance`
  (`src/layers/madyan.jsx`) a merchant's balance on a post (`h`, `w`, `tilt` degrees: 0 is a fair measure).
- Musa's story (`src/layers/musa.jsx`): `basket` (reed basket, `w`), `reeds` (papyrus clumps `x0`–`x1` on `y`,
  `h`), `staff` (`len`; `state: "serpent"` draws the ink serpent, `face`), `seawall` (a towering wall of water
  `x0`–`x1` from the sea floor `y` up `h`, its sheer `face` side onto the path; part the sea with two walls
  whose `move` slides them apart and up, as The Sea Parts does).
  `tablets` (two stone tablets, `h`, rows of strokes for writing, `glow`), `boat` (`w`, `hole`) and `chest` (the
  gilded chest of 2:248 on carrying poles, `w`, `glow`). `animals`
  kinds `calf` (gold) and `yellowcow` (2:69). `ants` (creatures.jsx) is a file of ink ants (`x0`–`x1` on `y`, `count`, `s`, `home`). `whale` (musa.jsx) is a
  whale's back in ink breaking the water (`w`, `face`, `open`).
- Maryam's and Isa's story (`src/layers/isa.jsx`): `claybirds` (birds shaped of clay on a board, `x0`–`x1`,
  `count`, `s`, `wet`), `fruit` (a bowl of out-of-season fruit, `w`, `glow`) and `table` (the table sent down,
  `w`, `glow`; lower it with a `move`). A single angel is a `crowd` of `kind: "angels"` with `count` 1 in a
  tiny `area` (a column of light, never a figure).
- `animals` kinds `dog` (lying, forelegs stretched: the sleepers' dog) and `donkey`.
- Crowds of people read best at `glow` 0.1–0.15 and `dim` 0.4 by day: brighter, hundreds of them wash out
  into a band of white.
- Ibrahim's land (`src/layers/ur.jsx`): `idol` (faceless; `kind` stone, wood, gilt, clay), `ziggurat`
  (stepped temple tower with stairs and shrine), `tent` (goat hair, `lit` lamp inside) and `ram` (only as
  light). `numerals` can `count` plainly from one (Hajar's seven runs).
- One setting per place: never reuse a room or landscape for a different place (the same place may look
  the same in later scenes). Rooms (`src/layers/interiors.jsx`): `wall` (`material` plaster, mudbrick,
  glazed, granite, cedar, marble, stone; `frieze` {at, h, style lotus/rosette/zigzag/vine/lattice, colors};
  `dado`; `openings` [{x, w, h, kind door/window/arch, lit, view {sky, land, moon}}]; `beams`, `niches`)
  and `colonnade` (`xs`, `y`, `h`, `w`, `style` papyrus/lotus/pier/cedar/crystal/colossus). 
  `tools/generators/rooms.py` keeps each place's room (Namrud, al-Aziz, the king of Egypt, Yusuf's hall,
  Yaqub's house, Pharaoh, Dawud's chamber and court, Sulayman, the smithy): `room(place)` + `front(place)`.
  (`Pillars` is town.jsx's painter; the interiors one is `colonnade`.)
- api.alquran.cloud is reachable from this machine (it was blocked in an earlier workspace, when most ayat came
  from two agreeing GitHub mirrors; `src/data/ayahs.SOURCE.md` has that history). On 18 Nov 2026 every ayah on
  file was compared with the API itself (`node scripts/verify-ayahs.mjs`: Uthmani Arabic and Sahih International,
  whole surahs) and all matched. Run it again after adding ayat. If the host is ever blocked again, use the
  two-mirror method or leave the beat a `pendingVerse`. Copies such as quran-json and fawazahmed0 drop closing
  punctuation from Sahih International: never use a mirror that fails the match. `npm run ayahs` collects refs from lessons and units too.
- A whole single ayah may leave `ar` out (as `npm run verses` writes it; the checker then requires its English to be
  the whole ayah). 118 verse moments show part of an ayah with a hand-chosen `ar` range and matching English.
- `npm run ayahs` keeps every ayah already on file, even one no scene cites yet, and survives one failed fetch
  (it notes the failures and goes on) — a verse fetched for a scene still being written is not lost.
- On phones a long verse sets itself smaller until it fits above the chronicle (`fit` in Captions.jsx, never under
  66%); if it still cannot fit (a small phone) the chronicle folds away for that beat (`crowded` in ScenePlayer).
- Arabic titles must not quote the Quran even when its ayat are not fetched yet (the checker can only catch
  phrases from fetched ayat): "يوم الزينة", "مجمع البحرين", "المن والسلوى", "سيل العرم" and "رجل يسعى" were caught by hand.
- `world.cycle` needs a `period` above 0 (0 divides by zero and blacks out the stage), and it does nothing while
  a `heavens` sky is shown (the sky drives the light): run days past with `tod` [from, to, ms, days] instead.
- A `heavens` body's default only covers `undefined`, not `null`: `"sun": null` used to crash the page with
  `Cannot read properties of null (reading 'size')` at `src/gl/heavens.jsx` (the `sun` default in the
  destructuring, then `sun.size` inside `place2`). The guard now reads `sun ? place2(...) : 0`. Keep `null`
  meaning "this body is not in the sky" and keep the guard.
- A wide `seawall` or `waves` card in front of a ship in the storm scene (The Lots) blacked out the whole
  stage in the headless renderer; a dark `water` band in front works. Check every new scene's still is not black.
- Scene ids are unique across all chapters (`son`, `call`, `warning` were taken): `npm run check` says so.
- Painters drawn on a live 2D canvas (`useCanvas`, such as the old `globe`) do not paint onto GL cards; a GL
  native with the same type name takes over in GL scenes (`heavens`, `globe`).
- A shader's clock (`clock.elapsedTime`) can be very large in a still or after long play: never let it push
  a threshold that should settle (the globe's lights once switched off for good as it turned).
- Chapter 1 was rebuilt for the GL stage keeping each scene's words, verses and timing; its old 2D
  compositions are in git history. Chapters 2–3 likewise: `tools/generators/c2_3.py` reads the 2D originals kept in
  `tools/generators/legacy2d/` and composes each scene anew in true scale (`W`, `frame`, `at` in that file place
  cameras and overlays by numbers). Their places: Adam's valley (scene 20, as chapter 1's), the lands of scene 21,
  Idris's street, room, market and summit, the town of the five and the statues (26–30, one square), the hill
  above it, the chiefs' terrace, the plain of the ark, the flood, the sea, al-Judi, the new earth.
- A `dust` box is in world units ([x − 800, 450 − y, z], not scaled by depth): to fill the air over a far
  city (depth 0.1, z −9000) its x and y spans must be ten times wider, and `size` large (points shrink with
  distance).
- A card's dry-brush flecks fall only on real edges (where its cover changes sharply); soft washes such as
  clouds stay whole. Before, half-clear paintings broke into a blocky mosaic.
- Daylight figures of light blow out to white: use `glow` 0.1–0.3, `bright` ~0.85, `solid` ~0.5.
- Cards draw in depth order with no depth buffer: a floor card must stand behind everything on it, a
  crowd's whole mesh sorts by its middle Z, and a dune band in front hides whatever stands below its crest.
- Never set `renderOrder` on a three.js group (it sorts all children before every card).
- Depth-of-field blurs cards only (mip bias); crowds and lights stay sharp.
- `postprocessing` needs three < 0.187 (pinned 0.186.0). A composer disposes its effects on unmount.
- Bash heredocs break on JSX and apostrophes: write code with the Write tool, or a `.cjs` patch file.
- `captionHoldMs` in `src/lib/pacing.js` (how long a beat must hold so its words can be read: `READ_CPS`, the Arabic
  paint-in, a short settle, capped at 30 s) is done and tested in `pacing.test.js`.
