import { VOCAB, SIGNS } from '../data/index.js';
import { h } from '../lib/dom.js';
import { openBigCard } from './bigcard.js';
import { speakBtn, starBtn, phraseKey, backLink } from './common.js';

function renderTopic(root, id) {
  const t = VOCAB.find((x) => x.topic === id);
  if (!t) return renderIndex(root);
  root.append(backLink('#/v', 'Từ vựng'), h('h1', {}, (t.icon || '') + ' ' + t.title),
    h('div', { class: 'list' }, t.items.map((it) => h('div', { class: 'phrase compact' },
      h('button', { type: 'button', class: 'phrase-main', onclick: () => openBigCard(it) },
        h('span', { class: 'zh', lang: 'zh-CN' }, it.zh), h('span', { class: 'py' }, it.py), h('span', { class: 'vi' }, it.vi), it.en ? h('span', { class: 'en', lang: 'en' }, it.en) : null),
      h('div', { class: 'phrase-tools' }, speakBtn(it.zh), starBtn({ k: phraseKey(it.zh), zh: it.zh, py: it.py, vi: it.vi, en: it.en }))))));
}

function renderIndex(root) {
  root.append(h('h1', {}, 'Từ vựng'),
    h('div', { class: 'grid' }, VOCAB.map((t) => h('a', { class: 'tile', href: '#/v/' + t.topic },
      h('span', { class: 'big-ico' }, t.icon || '•'), h('span', { class: 'tile-title' }, t.title), h('span', { class: 'sub' }, t.items.length + ' từ')))),
    h('h2', {}, 'Biển hiệu'),
    h('p', { class: 'note' }, 'Chữ thường gặp trên biển, vẽ giống ngoài đời.'),
    h('div', { class: 'signs-list' }, SIGNS.map((s) => h('button', {
      type: 'button', class: 'sign-card',
      onclick: () => openBigCard({ zh: s.zh, py: s.py, vi: s.vi, en: s.en, note: s.note }),
    }, h('span', { class: 'plate ' + (s.color || 'white'), lang: 'zh-CN' }, s.zh),
      h('span', { class: 'sign-py' }, s.py), h('span', { class: 'sign-vi' }, s.vi), s.en ? h('span', { class: 'sub en', lang: 'en' }, s.en) : null, s.note ? h('span', { class: 'sub' }, s.note) : null))));
}

export function render(root, params = []) {
  if (params[0]) return renderTopic(root, params[0]);
  return renderIndex(root);
}
