import { h, clear } from '../lib/dom.js';
import { openBigCard } from './bigcard.js';
import { starBtn } from './common.js';

let worker = null;
let seq = 0;
let latest = 0;
let state = { ready: false, error: null };
let onResults = null;

function ensureWorker() {
  if (worker) return;
  state.error = null; // a fresh worker is a fresh attempt
  let w;
  try {
    w = new Worker('dict-worker.js', { type: 'module' });
  } catch {
    state.error = 'Không mở được từ điển trên máy này.';
    return;
  }
  worker = w;
  w.onmessage = (e) => {
    const m = e.data || {};
    if (m.error) { state.error = typeof m.error === 'string' ? m.error : 'Không nạp được từ điển.'; onResults?.(null, m); return; }
    state.error = null; // results arrived: whatever failed before has recovered
    if (m.ready) state.ready = true;
    if (m.id !== latest) { onResults?.(null, m); return; } // stale: only repaint the status
    onResults?.(m.results || [], m);
  };
  w.onerror = () => {
    // Drop the broken worker so the next query starts a new one (the worker itself retries loading).
    try { w.terminate(); } catch { /* ignore */ }
    if (worker === w) worker = null;
    state.ready = false;
    state.error = 'Không nạp được từ điển.';
    onResults?.(null, {});
  };
}

// Usage hints for words a traveller could pick wrongly.
const HINTS = { 变态反应: 'Từ chuyên môn y khoa, ít người hiểu. Nói dị ứng thì dùng 过敏 (guòmǐn).' };

function entryCard(e) {
  const defs = Array.isArray(e.d) ? e.d.join('; ') : String(e.d ?? '');
  const trad = e.t && e.t !== e.s ? ` [${e.t}]` : '';
  return h('div', { class: 'phrase dict-row' },
    h('button', { type: 'button', class: 'phrase-main', onclick: () => openBigCard({ zh: e.s, py: e.p, vi: defs }) },
      h('span', { class: 'zh', lang: 'zh-CN' }, e.s, trad ? h('span', { class: 'trad' }, trad) : null),
      h('span', { class: 'py' }, e.p), h('span', { class: 'vi' }, defs), HINTS[e.s] ? h('span', { class: 'note' }, HINTS[e.s]) : null),
    h('div', { class: 'phrase-tools' }, starBtn({ k: 'd:' + e.s, zh: e.s, py: e.p, vi: defs })));
}

export function render(root) {
  const out = h('div', { class: 'results' });
  const status = h('p', { class: 'note' });
  let timer = 0;
  const q = () => box.value.trim();

  const paintStatus = () => {
    status.textContent = state.error ? state.error : (!state.ready && q() ? 'Đang nạp từ điển…' : '');
    status.classList.toggle('err', !!state.error);
  };
  const run = () => {
    const text = q();
    if (!text) { latest = ++seq; clear(out); paintStatus(); return; }
    ensureWorker();
    paintStatus();
    if (!worker) return;
    latest = ++seq;
    worker.postMessage({ id: latest, q: text });
  };
  onResults = (results) => {
    paintStatus();
    if (!results) return;
    clear(out);
    if (!results.length) out.append(h('p', { class: 'note' }, 'Không có kết quả.'));
    for (const e of results) out.append(entryCard(e));
  };
  const box = h('input', {
    type: 'search', class: 'search', placeholder: 'Chữ Hán, pinyin (gaoyuan) hoặc tiếng Việt', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Tra từ điển',
    oninput: () => { clearTimeout(timer); timer = setTimeout(run, 150); },
  });
  root.append(h('h1', {}, 'Từ điển'), box, h('p', { class: 'note small' }, 'Nghĩa tham khảo (dịch máy từ CC-CEDICT)'), status, out);
}
