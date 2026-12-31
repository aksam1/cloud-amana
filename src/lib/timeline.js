// The story of time (#/timeline, src/components/Timeline.jsx): the five ages and every event on the scroll, oldest
// first. Dates are estimates (most are uncertain in Islamic tradition); the order follows src/story/timeline.json.
// Lines restate the scenes' own narration and use "God", like the scenes. timeline.test.js checks every scene exists.
export const AGES = {
  creation: { short: 'Creation', name: 'Creation', line: 'Before time, then the heavens and the earth', tone: '#2a3a6b', patina: '#4a63a8' },
  adam: { short: 'Adam', name: 'Adam and his children', line: 'The first people, and the first home', tone: '#34502c', patina: '#5f8c4f' },
  prophets: { short: 'Prophets', name: 'The prophets', line: 'Messengers to every people, one after another', tone: '#7a5622', patina: '#b0823e' },
  messenger: { short: 'Messenger ﷺ', name: 'The Final Messenger ﷺ', line: 'The last of the prophets', tone: '#1f4d42', patina: '#4e8c7e' },
  lastday: { short: 'Last Day', name: 'The Last Day', line: 'The signs, the Hour, and the gathering', tone: '#5e231c', patina: '#a8473a' },
};

// [id, age, title, when, line, more, first scene, picture (a still in src/assets/previews, or null for a painted light)]
export const EVENTS = [
  ['earth', 'creation', 'The Heavens and the Earth', '≈ 4.54 billion years ago', 'The heavens and the earth were one, then parted.', 'The earth is created, and the sky is raised above it.', 'heavens', 'heavens'],
  ['jinn', 'creation', 'The Jinn', 'Time unknown', 'The jinn are made from smokeless fire.', 'Iblis was one of them, as the Quran says.', 'jinn', null],
  ['adam', 'adam', 'Adam and Hawwa', '≈ 250,000 years ago (a guess)', 'The first humans, made to be stewards on earth.', 'The khalifah, the Garden, the whisper, repentance and the descent to earth.', 'khalifah', null],
  ['humanity', 'adam', 'Adam’s family on earth', 'After the descent', 'The first home, and the first wrong between brothers.', 'Habil and Qabil, the crow, and guidance passed to Shith.', 'covenant', null],
  ['idris', 'prophets', 'Prophet Idris', 'Time unknown', 'A man of truth who wrote with the pen.', 'He calls his people with patience and is raised to a high place.', 'shith-guidance', null],
  ['nuh', 'prophets', 'Prophet Nuh', '≈ 5,000 years ago', 'He calls his people for 950 years, then builds the ark.', 'Only a few believe. The ark is built on dry land, and the believers are carried through the flood.', 'nuh-call', null],
  ['hud', 'prophets', 'Prophet Hud', '≈ 3000–2000 BCE', 'Sent to the proud people of ʿAd.', 'They built tall and thought themselves strong. A wind came for seven nights and eight days.', 'dunes', null],
  ['salih', 'prophets', 'Prophet Salih', 'After Hud', 'Sent to Thamud, who carved homes in the rock.', 'They were given the she-camel as a sign, and they harmed her.', 'hijr', null],
  ['ibrahim', 'prophets', 'Prophet Ibrahim', '≈ 2000 BCE', 'He searches the sky and finds the One who made it.', 'The star, the moon and the sun all set. Ibrahim turns to their Maker, and later stands in the fire unharmed.', 'ur', 'search'],
  ['lut', 'prophets', 'Prophet Lut', '≈ 2000–1900 BCE', 'Sent to the cities of the plain.', 'He warns his people, and is taken out with his family before the morning.', 'plain', null],
  ['ismail', 'prophets', 'Prophet Ismail', '≈ 2000–1800 BCE', 'Ibrahim’s son, who helps raise the House.', 'A truthful messenger, remembered with his father at the Kaaba.', 'promise', null],
  ['ishaq', 'prophets', 'Prophet Ishaq', '≈ 2000–1800 BCE', 'A son promised to Ibrahim and Sarah in their old age.', 'Father of Yaqub, and a prophet in his own right.', 'isaac', null],
  ['yaqub', 'prophets', 'Prophet Yaqub', '≈ 1900–1700 BCE', 'Ishaq’s son, also known as Israel.', 'His sons become the twelve tribes.', 'household', null],
  ['yusuf', 'prophets', 'Prophet Yusuf', '≈ 1900–1600 BCE', 'A dream of eleven stars, and a long road to Egypt.', 'Thrown in a well, sold, jailed, then raised. In the end he forgives his brothers.', 'stars', 'stars'],
  ['ayyub', 'prophets', 'Prophet Ayyub', '≈ 2000–1400 BCE', 'He loses almost everything, and stays patient.', 'Years of illness and loss, then health and family restored.', 'blessed', 'restored'],
  ['shuayb', 'prophets', 'Prophet Shuʿayb', '≈ 1500–1400 BCE', 'Sent to Madyan, who cheated on the scales.', 'He calls them to give full measure and fair weight.', 'madyan', null],
  ['musa', 'prophets', 'Prophet Musa', '≈ 1450–1250 BCE', 'He stands before Pharaoh, and the sea parts.', 'Given the Torah, he leads the Children of Israel out of Egypt.', 'pharaoh', 'sea'],
  ['harun', 'prophets', 'Prophet Harun', '≈ 1450–1250 BCE', 'Musa’s brother and helper.', 'He is left with the people while Musa goes up the mountain.', 'calf', null],
  ['dhulkifl', 'prophets', 'Prophet Dhul-Kifl', 'Time unknown', 'Named in the Quran among the patient.', 'Who he was is discussed among scholars.', 'kifl', null],
  ['dawud', 'prophets', 'Prophet Dawud', '≈ 1100–1000 BCE', 'A king and prophet, given the Zabur.', 'The mountains and the birds praised God with him.', 'tabut', null],
  ['sulayman', 'prophets', 'Prophet Sulayman', '≈ 970–931 BCE', 'Dawud’s son, known for his wisdom.', 'He understood the speech of birds and ants, and judged with care.', 'field', null],
  ['ilyas', 'prophets', 'Prophet Ilyas', '≈ 900 BCE', 'He turns his people from the idol Baʿl.', 'A messenger to the Children of Israel.', 'baal', null],
  ['alyasa', 'prophets', 'Prophet Al-Yasaʿ', '≈ 900 BCE', 'He carries on after Ilyas.', 'Counted in the Quran among the best.', 'yasa', null],
  ['yunus', 'prophets', 'Prophet Yunus', '≈ 800 BCE', 'He leaves in anger, and calls out from the dark.', 'Swallowed by the whale, he repents, and is cast on the shore under a gourd plant.', 'leaving', 'gourd'],
  ['zakariya', 'prophets', 'Prophet Zakariya', '≈ 30–5 BCE', 'An old man who prays for a son.', 'Guardian of Maryam, and father of Yahya.', 'vow', null],
  ['yahya', 'prophets', 'Prophet Yahya', '≈ 5–4 BCE', 'Given wisdom while still a child.', 'A contemporary of Isa, gentle to his parents.', 'yahya', null],
  ['isa', 'prophets', 'Prophet Isa', '≈ 4 BCE', 'Born to Maryam, and given the Injil.', 'He speaks from the cradle, and God raises him up to Himself.', 'jibril', null],
  ['wisdom', 'prophets', 'Stories of wisdom', 'Times uncertain', 'The cave, Dhul-Qarnayn, Luqman and more.', 'The People of the Cave, the two gardens, the man who slept a hundred years, Luqman’s advice and the town by the sea.', 'cave', null],
  ['mawlid', 'messenger', 'The birth of the Prophet ﷺ', '570 CE', 'The final messenger is born in Mecca.', 'From the line of Ismail: the messenger Ibrahim had prayed for.', null, null],
  ['revelation', 'messenger', 'The first revelation', '610 CE', 'The first words of the Quran, in the Cave of Hira.', 'The first words revealed: recite in the name of your Lord who created (96:1).', null, null],
  ['wafat', 'messenger', 'The passing of the Prophet ﷺ', '632 CE', 'He passes away in Medina.', 'The Quran calls him the Messenger of God and last of the prophets (33:40).', null, null],
  ['minor', 'lastday', 'The minor signs', 'Before the Hour', 'Small signs that come before the end.', 'Lamps going out, one by one.', 'lamps', null],
  ['major', 'lastday', 'The major signs', 'Near the Hour', 'The great signs, among them Isa’s return.', 'Light coming down at dawn.', 'dawn', null],
  ['judgment', 'lastday', 'The Day of Judgment', 'The Hour', 'Every soul is shown what it carried of the Trust.', 'The earth is levelled, and all are gathered.', 'earth', null],
];

