# Where ayahs.json comes from

Each entry is one ayah: `ar` is the Uthmani text of the Tanzil Project (tanzil.net) exactly as the alquran.cloud
API serves it (edition `quran-uthmani`, with pause marks; the basmala the API puts before ayah 1 is removed), and
`en` is Sahih International (edition `en.sahih`).

- 76 ayat were fetched directly from api.alquran.cloud by `npm run ayahs`.
- 297 ayat were added on 10 November 2026 while that host was blocked from the workspace. They were taken from
  public mirrors on GitHub and accepted only because every check below passed:
  - Arabic: `azabcodes/quran_api` (`Quran/s<N>.json`, saved alquran.cloud responses, edition `quran-uthmani`)
    and `semarketir/quranjson` (`source/surah/surah_<N>.json`). Both match all 76 ayat already on file character
    for character, and they match each other on every one of the 294 ayat taken from them. Surah 36 is missing from
    the first mirror, so 36:20, 36:78 and 36:79 come from the second and were confirmed in a third
    (`TariqMK/Obsidian-Quran-Journal`).
  - English: Tanzil's `en.sahih.xml` (in `myquranapp/quran-data`) and `azabcodes/quran_api`
    (`quran-translated/en.sahih`). Both match all 76 ayat on file exactly, and they match each other on all 6,236.
- 130 ayat were added on 13 November 2026 for chapters 20 and 21, by the same two-mirror method and to the same
  standard: both mirrors match the 373 ayat already on file character for character, and they match each other on
  every one of the 130 new ones. No ayat already on file was changed.
- 17 ayat were fetched directly from api.alquran.cloud on 18 November 2026 (7:163-166, 2:65-66, 85:1-10, 38:41)
  for the four stories added then.
- **Re-checked on 18 November 2026:** from a machine that can reach api.alquran.cloud, all 520 ayat on file were
  compared with the API's `quran-uthmani` and `en.sahih` editions (whole surahs, the same basmala rule as
  `fetch-ayahs.mjs`). All 520 are identical, so every ayah taken from the mirrors is now confirmed against the
  primary source.
- 90 more ayat were added on 18 November 2026, after that check: for the Two Abodes page, the four new stories and
  four new lesson prayers (3:16, 3:194, 23:109, 60:5).
- **Re-checked on 19 November 2026:** all 610 ayat on file were compared with the API again in the same way, and
  all 610 are identical.
- 21 ayat were added on 24 December 2026 for the worth page (2:195, 2:222, 3:31, 3:57, 3:76, 3:146, 4:36, 4:148,
  7:31, 8:58, 9:119, 16:23, 17:23, 17:70, 22:38, 39:7, 49:9, 49:13, 53:32, 61:2, 61:3), by the same two-mirror
  method (the API host was blocked from the workspace). They have **not** yet been re-checked against the API.
- 2 more ayat were added on 31 December 2026 for wording fixes (22:30 for the mirror's honesty question, 47:18 for the
  lesson on the minor signs). The Arabic was copied from a saved alquran.cloud quran-uthmani response (GitHub mirror
  azabcodes/quran_api) and the English from Tanzil's Sahih International file (GitHub mirror myquranapp/quran-data).
  They have not been re-checked against the API.
- 14 more ayat were added on 2 January 2027 for the Islamic calendar (2:144, 2:187, 2:189, 2:203, 5:3, 9:36, 10:5, 62:9,
  97:1-5, 108:2), by the two-mirror method: both Arabic mirrors agree on all 14, and a control of 67 ayat already on
  file showed no difference. They have not been re-checked against the API.
- To re-check again: `node scripts/verify-ayahs.mjs` (needs api.alquran.cloud).

118 verse moments show part of an ayah. Their word ranges (`ar`) and matching English were chosen by hand (each
scene's beat has them); they are on the scholar's review sheet.
