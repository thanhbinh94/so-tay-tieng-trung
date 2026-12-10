// Pure scenario search. Text helpers are injected so this file has no imports and runs in Node.
export function createScenarioSearch({ stripVi, stripTone, hasHan }) {
  return function searchScenarios(scenarios, query, limit = 40) {
    const raw = String(query || '').trim();
    if (!raw) return [];
    const han = hasHan(raw);
    const v = stripVi(raw);
    const p = stripTone(raw.replace(/[0-9]/g, ''));
    const matches = (ph) => (han ? ph.zh.includes(raw) : (v && (stripVi(ph.vi).includes(v) || (ph.en && stripVi(ph.en).includes(v)))) || (p && stripTone(ph.py).includes(p)));
    const out = [];
    for (const sc of scenarios) {
      const titleHit = !han && v && stripVi(sc.title).includes(v);
      let hit = null;
      outer: for (const ph of sc.phrases || []) {
        if (matches(ph)) { hit = ph; break; }
        for (const r of ph.r || []) if (matches(r)) { hit = r; break outer; }
      }
      if (titleHit || hit) out.push({ sc, hit, titleHit: !!titleHit });
    }
    out.sort((a, b) => Number(b.titleHit) - Number(a.titleHit));
    return out.slice(0, limit);
  };
}

// Pure place search over cities and their places: zh substring, toneless pinyin, Vietnamese without marks, English.
// Returns [{ city, place }] (place is null for a city hit).
export function createPlaceSearch({ stripVi, stripTone, hasHan }) {
  return function searchPlaces(cities, query, limit = 12) {
    const raw = String(query || '').trim();
    if (!raw) return [];
    const han = hasHan(raw);
    const v = stripVi(raw);
    const p = stripTone(raw.replace(/[0-9]/g, ''));
    const matches = (o) => (han ? o.zh.includes(raw) : (v && (stripVi(o.vi).includes(v) || (o.en && stripVi(o.en).includes(v)))) || (p && stripTone(o.py).includes(p)));
    const out = [];
    for (const city of cities || []) {
      if (matches(city)) out.push({ city, place: null });
      for (const place of city.places || []) if (matches(place)) out.push({ city, place });
    }
    return out.slice(0, limit);
  };
}
