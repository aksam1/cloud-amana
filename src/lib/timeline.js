// The story of time (#/timeline, src/components/Timeline.jsx): the five ages and every event on the scroll, oldest
// first. No date is given, because neither the Quran nor a sahih hadith gives one; the order follows src/story/timeline.json.
// Lines restate the scenes' own narration and use "God", like the scenes. timeline.test.js checks every scene exists.
export const AGES = {
  creation: { short: 'Creation', name: 'Creation', line: 'Before time, then the heavens and the earth', tone: '#6a4bff', patina: '#8a6bff' },
  adam: { short: 'Adam', name: 'Adam and his children', line: 'The first people, and the first home', tone: '#1f9e7a', patina: '#3fcf8e' },
  prophets: { short: 'Prophets', name: 'The prophets', line: 'Messengers to every people, one after another', tone: '#e0762a', patina: '#ffa23d' },
  messenger: { short: 'Messenger ﷺ', name: 'The Final Messenger ﷺ', line: 'The last of the prophets', tone: '#128fa0', patina: '#22c3c9' },
  lastday: { short: 'Last Day', name: 'The Last Day', line: 'The signs, the Hour, and the gathering', tone: '#c2325f', patina: '#ff5f7a' },
};

// [id, age, title, when, line, more, first scene, picture: the scene and its moment (src/flat/Scenery.jsx), or null for quiet desert]
// `when` is left empty where the time is not known for sure: no date line is shown for that event.
export const EVENTS = [
  ['earth', 'creation', 'The Heavens and the Earth', '', 'The heavens and the earth were one, then parted.', 'The earth is created, and the sky is raised above it.', 'heavens', ['heavens', 3]],
  ['jinn', 'creation', 'The Jinn', '', 'The jinn are made from smokeless fire.', 'Iblis was one of them, as the Quran says.', 'jinn', ['jinn', 1]],
  ['adam', 'adam', 'Adam and Hawwa', '', 'The first humans, made to be stewards on earth.', 'The khalifah, the Garden, the whisper, repentance and the descent to earth.', 'khalifah', ['khalifah', 3]],
  ['humanity', 'adam', 'Adam’s family on earth', '', 'The first home, and the first wrong between brothers.', 'The two sons of Adam, the crow, and many men and women spread across the earth.', 'covenant', ['first-home', 1]],
  ['idris', 'prophets', 'Prophet Idris', '', 'A man of truth and a prophet, raised to a high station.', 'Counted among the patient, and raised to a high place.', 'idris', ['idris', 2]],
  ['nuh', 'prophets', 'Prophet Nuh', '', 'He calls his people for 950 years, then builds the ark.', 'Only a few believe. The ark is built, and the believers are carried through the flood.', 'nuh-call', ['building', 2]],
  ['hud', 'prophets', 'Prophet Hud', '', 'Sent to the proud people of ʿAd.', 'They built tall and thought themselves strong. A wind came for seven nights and eight days.', 'dunes', ['dunes', 1]],
  ['salih', 'prophets', 'Prophet Salih', '', 'Sent to Thamud, who carved homes in the rock.', 'They were given the she-camel as a sign, and they harmed her.', 'hijr', ['hijr', 1]],
  ['ibrahim', 'prophets', 'Prophet Ibrahim', '', 'He searches the sky and finds the One who made it.', 'The star, the moon and the sun all set. Ibrahim turns to their Maker, and later stands in the fire unharmed.', 'ur', ['search', 0]],
  ['lut', 'prophets', 'Prophet Lut', '', 'Sent to his own people.', 'He warns his people, and is taken out with his family before the morning.', 'plain', ['plain', 1]],
  ['ismail', 'prophets', 'Prophet Ismail', '', 'Ibrahim’s son, who helps raise the House.', 'A truthful messenger, remembered with his father at the Kaaba.', 'promise', ['promise', 1]],
  ['ishaq', 'prophets', 'Prophet Ishaq', '', 'A son promised to Ibrahim and Sarah in their old age.', 'Father of Yaqub, and a prophet in his own right.', 'isaac', ['isaac', 1]],
  ['yaqub', 'prophets', 'Prophet Yaqub', '', 'Ishaq’s son, also known as Israel.', 'His sons become the twelve tribes.', 'household', ['household', 1]],
  ['yusuf', 'prophets', 'Prophet Yusuf', '', 'A dream of eleven stars, and a long road to Egypt.', 'Thrown in a well, sold, jailed, then raised. In the end he forgives his brothers.', 'stars', ['stars', 2]],
  ['ayyub', 'prophets', 'Prophet Ayyub', '', 'He is tested with hardship, and stays patient.', 'Hardship and loss, then health and family restored.', 'blessed', ['restored', 1]],
  ['shuayb', 'prophets', 'Prophet Shuʿayb', '', 'Sent to Madyan, who cheated on the scales.', 'He calls them to give full measure and fair weight.', 'madyan', ['madyan', 1]],
  ['musa', 'prophets', 'Prophet Musa', '', 'He stands before Pharaoh, and the sea parts.', 'Given the Torah, he leads the Children of Israel out of Egypt.', 'pharaoh', ['sea', 3]],
  ['harun', 'prophets', 'Prophet Harun', '', 'Musa’s brother and helper.', 'He is left with the people while Musa goes up the mountain.', 'calf', ['springs', 2]],
  ['dhulkifl', 'prophets', 'Prophet Dhul-Kifl', '', 'Named in the Quran among the patient.', 'The Quran names him with Ismail and Idris (21:85).', 'kifl', ['kifl', 1]],
  ['dawud', 'prophets', 'Prophet Dawud', '', 'A king and prophet, given the Zabur.', 'The mountains and the birds praised God with him.', 'tabut', ['psalms', 1]],
  ['sulayman', 'prophets', 'Prophet Sulayman', '', 'Dawud’s son, known for his wisdom.', 'He understood the speech of birds and ants, and judged with care.', 'field', ['kingdom', 1]],
  ['ilyas', 'prophets', 'Prophet Ilyas', '', 'He turns his people from the idol Baʿl.', 'Counted in the Quran among the messengers.', 'baal', ['baal', 1]],
  ['alyasa', 'prophets', 'Prophet Al-Yasaʿ', '', 'Named among the outstanding.', 'Counted in the Quran among the best.', 'yasa', ['yasa', 1]],
  ['yunus', 'prophets', 'Prophet Yunus', '', 'He leaves in anger, and calls out from the dark.', 'Swallowed by a great fish, he repents, and is cast on the shore under a gourd plant.', 'leaving', ['gourd', 2]],
  ['zakariya', 'prophets', 'Prophet Zakariya', '', 'An old man who prays for a son.', 'Guardian of Maryam, and father of Yahya.', 'vow', ['mihrab', 1]],
  ['yahya', 'prophets', 'Prophet Yahya', '', 'Given wisdom while still a child.', 'A contemporary of Isa, gentle to his parents.', 'yahya', ['yahya', 1]],
  ['isa', 'prophets', 'Prophet Isa', '', 'Born to Maryam, and given the Injil.', 'He speaks from the cradle, and God raises him up to Himself.', 'jibril', ['palm', 1]],
  ['wisdom', 'prophets', 'Stories of wisdom', '', 'The cave, Dhul-Qarnayn, Luqman and more.', 'The People of the Cave, the two gardens, the man who slept a hundred years, Luqman’s advice and the town by the sea.', 'cave', ['cave', 1]],
  ['mawlid', 'messenger', 'The birth of the Prophet ﷺ', '', 'The final messenger is born in Mecca.', 'From the line of Ismail: the messenger Ibrahim had prayed for.', null, null],
  ['revelation', 'messenger', 'The first revelation', '', 'The first words of the Quran, in the Cave of Hira.', 'The first words revealed: recite in the name of your Lord who created (96:1).', null, null],
  ['wafat', 'messenger', 'The passing of the Prophet ﷺ', '', 'He passes away in Medina.', 'The Quran calls him the Messenger of God and last of the prophets (33:40).', null, null],
  ['minor', 'lastday', 'The minor signs', 'Before the Hour', 'Small signs that come before the end.', 'Lamps going out, one by one.', 'lamps', ['lamps', 1]],
  ['major', 'lastday', 'The major signs', 'Near the Hour', 'The great signs, among them Isa’s return.', 'Isa comes down by a white minaret, and the sun rises from the west.', 'dawn', ['dawn', 1]],
  ['judgment', 'lastday', 'The Day of Judgment', 'The Hour', 'Every soul is shown what it carried of the Trust.', 'The earth is levelled, and all are gathered.', 'earth', ['moths', 1]],
];

