// Dictionary parsing and search. Pure, no DOM: usable from Node and from a worker.
import { stripVi, stripTone, hasHan } from './text.js';

// Columns: simp, trad, pinyin, defs, rank, _p (toneless pinyin), _d (diacritic-free defs). Only the first
// four are required; missing rank is 0 and missing _p/_d are computed (slow: normalize per entry).
export function parseDict(text) {
  const out = [];
  let pos = 0;
  const n = text.length;
  while (pos < n) {
    let end = text.indexOf('\n', pos);
    if (end < 0) end = n;
    const line = text.slice(pos, end);
    pos = end + 1;
    if (!line || line.charCodeAt(0) === 35) continue;
    const f = (line.charCodeAt(line.length - 1) === 13 ? line.slice(0, -1) : line).split('\t');
    if (f.length < 4) continue;
    const rank = f.length > 4 ? parseInt(f[4], 10) || 0 : 0;
    out.push({
      s: f[0], t: f[1], p: f[2], d: f[3], rank,
      _p: f.length > 5 ? f[5] : stripTone(f[2]),
      _d: f.length > 6 ? f[6] : stripVi(f[3]),
    });
  }
  return out;
}

// Vietnamese-only letters (not used by marked pinyin).
const VI_ONLY = /[ăâêôơưđạảãấầẩẫậắằẳẵặẹẻẽếềểễệỉĩịọỏốồổỗộớờởỡợụủứừửữựỳỷỹỵ]/i;
// Marks used only by pinyin (caron, macron, ü); acute/grave are shared.
const PY_ONLY = /[āēīōūǎěǐǒǔǖǘǚǜü]|u:/i;
const ANY_MARK = /[^\u0000-\u007f]/;

function isWordChar(c) { return /[a-z0-9]/.test(c); }

const TRAIL_PAREN = /\s*\([^()]*\)\s*$/;

function defRank(d, q) {
  // d and q are already stripVi'd. 0 whole definition (a "; "-separated part, ignoring a trailing
  // parenthetical), 1 whole word, 2 contains, -1 none.
  let i = d.indexOf(q);
  if (i < 0) return -1;
  for (const seg of d.split('; ')) {
    if (seg === q || (seg.length > q.length && seg.startsWith(q) && seg[q.length] === ' ' && seg.slice(q.length).replace(TRAIL_PAREN, '') === '')) return 0;
  }
  while (i >= 0) {
    const before = i === 0 ? '' : d[i - 1];
    const end = i + q.length;
    const after = end >= d.length ? '' : d[end];
    if (!isWordChar(before) && !isWordChar(after)) return 1;
    i = d.indexOf(q, i + 1);
  }
  return 2;
}

export function searchDict(entries, query, limit = 50) {
  const raw = String(query ?? '').trim();
  if (!raw) return [];
  const hits = []; // [score, rank, headword length, entry]

  if (hasHan(raw)) {
    for (const e of entries) {
      let r = 3;
      for (const h of e.t ? [e.s, e.t] : [e.s]) {
        const i = h.indexOf(raw);
        if (i < 0) continue;
        const k = h.length === raw.length ? 0 : i === 0 ? 1 : 2;
        if (k < r) r = k;
      }
      if (r < 3) hits.push([r, e.rank, e.s.length, e]);
    }
  } else {
    const hasMarks = ANY_MARK.test(raw);
    const viOnly = hasMarks && !PY_ONLY.test(raw) && VI_ONLY.test(raw);
    const pyOnly = hasMarks && PY_ONLY.test(raw);
    const ambiguous = hasMarks && !viOnly && !pyOnly; // only shared acute/grave marks
    const qp = stripTone(raw.replace(/[1-5]/g, ''));
    const qv = stripVi(raw).replace(/\s+/g, ' ');
    const usePy = !viOnly && qp.length > 0;
    const useVi = !pyOnly && qv.length > 0;
    for (const e of entries) {
      let score = 99;
      if (usePy) {
        if (e._p === qp) score = 10;
        else if (e._p.startsWith(qp)) score = 20;
      }
      if (useVi && e._d.includes(qv)) {
        const r = defRank(e._d, qv);
        if (r >= 0) {
          // whole definition = exact pinyin tier (10); whole word = pinyin prefix tier (20); contains = 30
          const s = ambiguous && r === 0 ? 5 : 10 + r * 10;
          if (s < score) score = s;
        }
      }
      if (score < 99) hits.push([score, e.rank, e.s.length, e]);
    }
  }
  hits.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
  return hits.slice(0, limit).map(h => h[3]);
}
