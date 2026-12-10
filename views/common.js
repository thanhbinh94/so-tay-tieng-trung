import { h } from '../lib/dom.js';
import { canSay, say, onVoices } from '../lib/audio.js';
import * as store from '../lib/store.js';

let toastEl = null;
let toastTimer = 0;
export function toast(msg) {
  if (!toastEl) { toastEl = h('div', { class: 'toast', role: 'status' }); document.body.append(toastEl); }
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

// Speaker button: stays hidden until we know something can really be played.
export function speakBtn(zh, cls = '') {
  const b = h('button', {
    type: 'button', class: ('icon-btn speak ' + cls).trim(), hidden: true, 'aria-label': 'Nghe đọc',
    onclick: (e) => { e.stopPropagation(); say(zh).catch(() => toast('Không phát được âm thanh')); },
  }, '🔊');
  const check = () => canSay(zh).then((ok) => { if (ok) { b.hidden = false; off?.(); } }, () => {});
  let off = null;
  check();
  // Voices can load late: show the button once a Chinese voice appears.
  if (b.hidden) off = onVoices(() => { if (b.hidden) check(); });
  return b;
}

// Offline-ready state, written by app.js (service worker) and shown in "Của tôi".
export const offline = { ready: false, version: '', listeners: new Set() };
export function setOffline(ready, version = '') {
  offline.ready = ready; offline.version = version;
  for (const f of [...offline.listeners]) f();
}

export function starBtn(item) {
  const b = h('button', { type: 'button', class: 'icon-btn star', 'aria-label': 'Lưu' });
  const paint = () => { const on = store.isFav(item.k); b.textContent = on ? '★' : '☆'; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); };
  b.addEventListener('click', (e) => { e.stopPropagation(); store.toggleFav(item); paint(); });
  paint();
  return b;
}

export const phraseKey = (zh) => 'p:' + zh;

export function backLink(href, text = 'Quay lại') {
  return h('a', { class: 'back', href }, '← ' + text);
}

export function emptyNote(text) { return h('p', { class: 'note' }, text); }
