# Draft: asking permission to quote the Saheeh International translation

Amanah quotes 610 ayat of the Saheeh International English translation word for word (`src/data/ayahs.json`,
fetched as the `en.sahih` edition). The translation is under copyright. Its publisher, Abul-Qasim Publishing
House in Jeddah, has let many free and non-commercial sites quote it, but that is their decision to make for this
site too. Send this to the publisher; the address is on the copyright page of a printed copy or on their own site.
Fill in the bracketed parts. Keep the reply (or a note of it) beside this file.

---

**Subject:** Permission to quote the Saheeh International translation in a free story app

Assalamu alaikum,

I make Amanah (https://amanah-stories.netlify.app), a free web app that tells the stories of the prophets in
illustrated scenes, with short lessons after each part. It has no adverts, no sales, no accounts and no payments.

Where a scene or lesson quotes the Quran, it shows the ayah in Arabic with the Saheeh International English beside
it, word for word, with the reference (for example 33:72) and a link to read it at quran.com. In all, 610 ayat are
quoted this way, many of them in part. The text is never changed or paraphrased; where only part of an ayah is
shown, the gap is marked with an ellipsis.

The app's About page says: "The English is the Sahih International translation." I would like to ask:

1. May Amanah continue to quote the translation in this way, free of charge?
2. Is there a credit line you would like shown, and where (on the About page, with each verse, or both)?
3. Are there any conditions I should follow, for example on quoting part of an ayah?

If you would rather it were not used, please tell me and I will replace it.

JazakAllahu khayran,

[Your name, or "The maker of Amanah"]
[The address you want the reply to go to]

---

## After the reply

- If they ask for a credit line, add it to the About page (`src/components/About.jsx`, the line that names the
  translation) and, if asked, under each verse (`src/components/Captions.jsx`, which draws the verse panel).
- Note the date and what was agreed here, without names or addresses (the repository may be public).
