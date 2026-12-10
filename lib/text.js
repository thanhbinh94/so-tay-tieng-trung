// Text helpers shared by the dictionary search and the UI. Pure, no DOM.

const VI_MARKS = /[\u0300-\u036f]/g;

export function stripVi(s) {
  return String(s).toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(VI_MARKS, '').normalize('NFC');
}

export function stripTone(py) {
  return String(py).toLowerCase()
    .replace(/u:|ü|ǖ|ǘ|ǚ|ǜ/g, 'v')
    .normalize('NFD').replace(VI_MARKS, '').normalize('NFC')
    .replace(/\s+/g, '');
}

const TONES = {
  a: ['a', 'ā', 'á', 'ǎ', 'à'],
  e: ['e', 'ē', 'é', 'ě', 'è'],
  i: ['i', 'ī', 'í', 'ǐ', 'ì'],
  o: ['o', 'ō', 'ó', 'ǒ', 'ò'],
  u: ['u', 'ū', 'ú', 'ǔ', 'ù'],
  ü: ['ü', 'ǖ', 'ǘ', 'ǚ', 'ǜ'],
};

const COMBINING = ['', '\u0304', '\u0301', '\u030c', '\u0300'];

function markSyllable(syl) {
  const m = /^([A-Za-züÜ:]+)([1-5])$/.exec(syl);
  if (!m) return syl;
  const base = m[1].replace(/u:/g, 'ü').replace(/U:/g, 'Ü').replace(/v/g, 'ü').replace(/V/g, 'Ü');
  const tone = Number(m[2]);
  if (tone === 5) return base;
  const low = base.toLowerCase();
  let idx = low.search(/[ae]/);
  if (idx < 0) {
    const ou = low.indexOf('ou');
    if (ou >= 0) idx = ou;
    else {
      for (let i = low.length - 1; i >= 0; i--) if (/[aeiouü]/.test(low[i])) { idx = i; break; }
    }
  }
  if (idx < 0) {
    // No vowel (m, n, ng, hm, hng): the mark goes on the first m/n, as a combining accent.
    const mn = low.search(/[mn]/);
    if (mn < 0) return base;
    return (base.slice(0, mn + 1) + COMBINING[tone] + base.slice(mn + 1)).normalize('NFC');
  }
  const ch = base[idx];
  const marked = TONES[ch.toLowerCase()][tone];
  return base.slice(0, idx) + (ch === ch.toLowerCase() ? marked : marked.toUpperCase()) + base.slice(idx + 1);
}

export function numToMark(s) {
  return String(s).split(/(\s+)/).map(tok => (/^\s*$/.test(tok) ? tok : markSyllable(tok))).join('');
}

export function hasHan(s) {
  return /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]|[\ud840-\ud87f][\udc00-\udfff]/.test(String(s));
}
