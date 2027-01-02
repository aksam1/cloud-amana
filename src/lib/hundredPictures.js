// A still of each place, taken from the place itself (docs/hadith-places.md says how): the list shows it, and the
// place page shows it while the place is being built, or instead of it on a device that cannot draw in 3D.
const FILES = import.meta.glob('../assets/hundred/*.webp', { eager: true, query: '?url', import: 'default' });

export const picture = (h) => FILES[`../assets/hundred/${h.theme}-${h.scene}.webp`];
