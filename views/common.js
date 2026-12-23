import { h, clear } from '../lib/dom.js';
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
export const offline = { ready: false, version: '', failed: false, progress: '', listeners: new Set() };
export function setOffline(ready, version = '', { failed = false, progress = '' } = {}) {
  Object.assign(offline, { ready, version, failed: failed && !ready, progress });
  for (const f of [...offline.listeners]) f();
}

// Offline status line, repainted while it is on the page. onlyFailed: stays empty unless the download failed.
export function offlineBox(onlyFailed, onPaint = () => {}) {
  const box = h('div', { role: 'status' });
  let mounted = false;
  const paint = () => {
    if (mounted && !box.isConnected) { offline.listeners.delete(paint); return; }
    mounted = mounted || box.isConnected;
    clear(box);
    if (offline.failed) {
      box.append(h('p', { class: 'note err' }, 'Chưa tải đủ dữ liệu để dùng khi không có mạng. Hãy mở app lúc có Wi-Fi ổn định và bấm Tải lại.' + (offline.progress ? ' ' + offline.progress + '.' : '')),
        h('button', { type: 'button', class: 'btn', onclick: () => location.reload() }, 'Tải lại'));
    } else if (!onlyFailed) {
      box.append(h('p', { class: 'note offline' + (offline.ready ? ' ok' : '') }, offline.ready
        ? (window.Capacitor ? 'Đã cài sẵn trong app, dùng không cần mạng' : 'Đã sẵn sàng dùng không cần mạng')
        : 'Đang tải dữ liệu để dùng không cần mạng… ' + offline.progress));
    }
    onPaint();
  };
  offline.listeners.add(paint);
  paint();
  return box;
}

export function starBtn(item) {
  const b = h('button', { type: 'button', class: 'icon-btn star', 'aria-label': 'Lưu' });
  const paint = () => { const on = store.isFav(item.k); b.textContent = on ? '★' : '☆'; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); };
  b.addEventListener('click', (e) => { e.stopPropagation(); store.toggleFav(item); paint(); });
  paint();
  return b;
}

export const phraseKey = (zh) => 'p:' + zh;

export function backLink(href, text) {
  return h('a', { class: 'back', href }, 'Về ' + text);
}

export function emptyNote(text) { return h('p', { class: 'note' }, text); }
