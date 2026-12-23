import { PLACES } from '../data/index.js';
import { h } from '../lib/dom.js';
import { openBigCard } from './bigcard.js';
import { speakBtn, starBtn, phraseKey, backLink } from './common.js';

const { helper, cities, general } = PLACES;

function placeRow(p) {
  return h('div', { class: 'phrase', id: 'pl-' + p.id },
    h('button', { type: 'button', class: 'phrase-main', onclick: () => openBigCard({ zh: p.zh, py: p.py, vi: p.vi, en: p.en, lead: helper }) },
      h('span', { class: 'zh small', lang: 'zh-CN' }, p.zh), h('span', { class: 'py' }, p.py), h('span', { class: 'vi' }, p.vi),
      h('span', { class: 'en', lang: 'en' }, p.en), h('span', { class: 'note' }, p.note)),
    h('div', { class: 'phrase-tools' }, speakBtn(p.zh), starBtn({ k: phraseKey(p.zh), zh: p.zh, py: p.py, vi: p.vi, en: p.en })));
}

export function render(root, params = []) {
  const kids = [backLink('#/s', 'Tình huống'), h('h1', {}, '🗺️ Địa danh & cần biết'),
    ...general.map((g) => h('details', { class: 'pl-gen' }, h('summary', {}, g.icon + ' ' + g.title), h('ul', {}, g.lines.map((l) => h('li', {}, l))), g.source ? h('p', { class: 'note small' }, 'Nguồn: ' + g.source) : null))];
  for (const c of cities) {
    kids.push(h('section', { class: 'pl-city', id: 'pl-' + c.id },
      h('h2', {}, c.icon + ' ' + c.zh + ' · ' + c.vi + ' · ' + c.en),
      h('p', { class: 'alt' }, 'khoảng ' + c.altitude.toLocaleString('vi-VN') + ' m'),
      h('ul', { class: 'info' }, c.info.map((l) => h('li', {}, l))),
      h('div', { class: 'list' }, c.places.map(placeRow))));
  }
  root.append(...kids);
}

export function afterScroll(params = []) {
  const target = params[0] && document.getElementById('pl-' + params[0]);
  if (target) {
    target.scrollIntoView({ block: 'center' });
    target.classList.add('hl');
    setTimeout(() => target.classList.remove('hl'), 2500);
  }
}
