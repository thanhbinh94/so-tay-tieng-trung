// Favourites and private cards, kept on this device only (localStorage key "sotay.v1").
// createStore(storage) is pure logic so Node tests can inject a fake storage.
export const KEY = 'sotay.v1';

function memoryStorage() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => void m.set(k, String(v)), removeItem: (k) => void m.delete(k) };
}

const str = (v) => (typeof v === 'string' ? v : '');

export function createStore(storage) {
  let data = null;

  function load() {
    if (data) return data;
    let raw = null;
    try { raw = JSON.parse(storage.getItem(KEY)); } catch { raw = null; }
    const fav = Array.isArray(raw?.fav)
      ? raw.fav.filter((x) => x && typeof x.k === 'string' && x.k).map((x) => ({ k: x.k, zh: str(x.zh), py: str(x.py), vi: str(x.vi), en: str(x.en) }))
      : [];
    const cards = Array.isArray(raw?.cards)
      ? raw.cards.filter((x) => x && typeof x.id === 'string' && x.id).map((x) => ({ id: x.id, title: str(x.title), zh: str(x.zh), note: str(x.note) }))
      : [];
    data = { fav, cards };
    return data;
  }

  function persist() {
    try { storage.setItem(KEY, JSON.stringify(data)); return true; } catch { return false; }
  }

  return {
    isFav: (k) => load().fav.some((f) => f.k === k),
    // Returns the new state (true = now a favourite).
    toggleFav(item) {
      const d = load();
      const i = d.fav.findIndex((f) => f.k === item.k);
      if (i >= 0) { d.fav.splice(i, 1); persist(); return false; }
      d.fav.unshift({ k: item.k, zh: str(item.zh), py: str(item.py), vi: str(item.vi), en: str(item.en) });
      persist();
      return true;
    },
    favs: () => load().fav.slice(),
    cards: () => load().cards.slice(),
    // card = {id?, title, zh, note}; a missing id creates a new card.
    saveCard(card) {
      const d = load();
      const clean = { id: card.id || 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title: str(card.title).trim(), zh: str(card.zh).trim(), note: str(card.note).trim() };
      const i = d.cards.findIndex((c) => c.id === clean.id);
      if (i >= 0) d.cards[i] = clean; else d.cards.push(clean);
      persist();
      return clean;
    },
    exportCards: () => JSON.stringify(load().cards),
    // Text from exportCards() on another phone. Same id overwrites, so importing twice adds nothing.
    // Returns how many cards were taken; throws when the text is not a card list.
    importCards(text) {
      const list = JSON.parse(text);
      if (!Array.isArray(list)) throw new Error('not a card list');
      const cut = (v) => str(v).slice(0, 500);
      let n = 0;
      for (const x of list.slice(0, 200)) {
        if (!x || typeof x !== 'object' || !(cut(x.title).trim() || cut(x.zh).trim())) continue;
        this.saveCard({ id: /^[a-z0-9]{1,24}$/.test(x.id) ? x.id : '', title: cut(x.title), zh: cut(x.zh), note: cut(x.note) });
        n++;
      }
      return n;
    },
    deleteCard(id) {
      const d = load();
      const n = d.cards.length;
      d.cards = d.cards.filter((c) => c.id !== id);
      if (d.cards.length !== n) persist();
      return d.cards.length !== n;
    },
  };
}

let ls = null;
try { ls = globalThis.localStorage || null; } catch { ls = null; }
const def = createStore(ls || memoryStorage());
export const isFav = def.isFav;
export const toggleFav = def.toggleFav;
export const favs = def.favs;
export const cards = def.cards;
export const saveCard = def.saveCard;
export const deleteCard = def.deleteCard;
export const exportCards = def.exportCards;
export const importCards = (text) => def.importCards(text);
