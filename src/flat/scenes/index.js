// One file of pictures for each chapter, fetched when a scene of that chapter is opened.
const files = import.meta.glob('./c*.js');
const got = new Map();
export function pictures(chapter) {
  const k = `./c${chapter}.js`;
  if (!got.has(k)) {
    const p = files[k] ? files[k]().then((m) => m.default) : Promise.resolve({});
    got.set(k, p);
    p.catch(() => got.delete(k)); // offline just now: ask again next time
  }
  return got.get(k);
}
