import { h } from '../lib/dom.js';
import { speakBtn } from './common.js';

let overlay = null;
let lock = null;
let gen = 0; // bumped on every open/close so a late wake-lock request can tell it is stale

async function acquire() {
  if (!navigator.wakeLock || lock) return;
  const my = gen;
  try {
    const l = await navigator.wakeLock.request('screen');
    if (my !== gen || !overlay) { try { l.release?.(); } catch { /* ignore */ } return; } // card closed meanwhile
    lock = l;
    l.addEventListener?.('release', () => { if (lock === l) lock = null; });
  } catch { lock = null; }
}
function release() {
  try { lock?.release?.(); } catch { /* ignore */ }
  lock = null;
}

// The browser drops the lock when the page is hidden; take it again when we come back.
document.addEventListener('visibilitychange', () => {
  if (overlay && document.visibilityState === 'visible' && !lock) acquire();
});

// Shrinks the font until the text fits inside its box (both width and height).
function fit(node, maxPx, minPx) {
  const box = node.parentElement;
  let size = maxPx;
  node.style.fontSize = size + 'px';
  const room = () => Math.max(120, box.clientHeight);
  while (size > minPx && (node.scrollWidth > node.clientWidth + 1 || node.scrollHeight > room())) {
    size = Math.floor(size * 0.92);
    node.style.fontSize = size + 'px';
  }
}

export function isOpen() { return !!overlay; }

export function closeBigCard(fromPop = false) {
  if (!overlay) return;
  overlay.remove();
  overlay = null;
  gen++;
  release();
  document.body.classList.remove('noscroll');
  if (!fromPop && history.state?.bigcard) { pendingBack++; history.back(); }
}

// Back button closes the card. A popstate that belongs to a card we closed ourselves (history.back() in
// closeBigCard) can arrive after a new card was already opened: that one must not close the new card.
let pendingBack = 0;
window.addEventListener('popstate', () => {
  if (pendingBack > 0) { pendingBack--; return; }
  if (overlay) closeBigCard(true);
});

// opts: { emoji?, img? (photo path), zh, say? (spoken instead of zh), py?, vi?, note?, en?, extra?: {zh,py,vi,en}, lead?: {zh,py,vi} (a fixed line shown above the name) }
export function openBigCard(opts) {
  if (overlay) closeBigCard(true);
  const zhEl = h('div', { class: 'bc-zh', lang: 'zh-CN' }, opts.zh);
  const zhBox = h('div', { class: 'bc-zhbox' }, zhEl);
  const lead = opts.lead ? h('div', { class: 'bc-lead' },
    h('div', { class: 'bc-lzh', lang: 'zh-CN' }, opts.lead.zh),
    opts.lead.py ? h('div', { class: 'bc-py small' }, opts.lead.py) : null,
    opts.lead.vi ? h('div', { class: 'bc-vi small' }, opts.lead.vi) : null,
    h('div', { class: 'bc-actions' }, speakBtn(opts.lead.zh, 'big'))) : null;
  const parts = [
    lead,
    opts.emoji ? h('div', { class: 'bc-emoji', 'aria-hidden': 'true' }, opts.emoji) : null,
    opts.img ? h('img', { class: 'bc-img', src: opts.img, alt: '' }) : null,
    zhBox,
    opts.py ? h('div', { class: 'bc-py' }, opts.py) : null,
    opts.vi ? h('div', { class: 'bc-vi' }, opts.vi) : null,
    opts.en ? h('div', { class: 'bc-en', lang: 'en' }, opts.en) : null,
    opts.note ? h('div', { class: 'bc-note' }, opts.note) : null,
    opts.zh ? h('div', { class: 'bc-actions' }, speakBtn(opts.say || opts.zh, 'big')) : null,
  ];
  if (opts.extra) {
    parts.push(h('div', { class: 'bc-extra' },
      h('div', { class: 'bc-xzh', lang: 'zh-CN' }, opts.extra.zh),
      opts.extra.py ? h('div', { class: 'bc-py small' }, opts.extra.py) : null,
      opts.extra.vi ? h('div', { class: 'bc-vi small' }, opts.extra.vi) : null,
      opts.extra.en ? h('div', { class: 'bc-en', lang: 'en' }, opts.extra.en) : null,
      h('div', { class: 'bc-actions' }, speakBtn(opts.extra.zh, 'big'))));
  }
  overlay = h('div', { class: 'bigcard', role: 'dialog', 'aria-modal': 'true', onclick: () => closeBigCard() },
    h('div', { class: 'bc-body' }, parts),
    h('div', { class: 'bc-hint' }, 'Chạm vào màn hình để đóng'));
  document.body.append(overlay);
  document.body.classList.add('noscroll');
  gen++;
  history.pushState({ bigcard: 1 }, '');
  const big = opts.emoji || opts.img ? 0.2 : 0.3;
  fit(zhEl, Math.min(Math.round(window.innerWidth * big * 1.6), 220), 28);
  acquire();
}
