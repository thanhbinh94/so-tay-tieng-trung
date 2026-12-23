import { EMERGENCY } from '../data/index.js';
import { h } from '../lib/dom.js';
import * as store from '../lib/store.js';
import { openBigCard } from './bigcard.js';
import { speakBtn, starBtn, phraseKey, backLink } from './common.js';

const PHONE = /^(?=(?:\D*\d){3})[+0-9 ()-]{6,}$/;
const tel = (n, text) => h('a', { class: 'btn primary', href: 'tel:' + n.replace(/[^+0-9]/g, '') }, text || n);

function line(o, extraTools) {
  return h('div', { class: 'phrase' },
    h('button', { type: 'button', class: 'phrase-main', onclick: () => openBigCard(o) },
      h('span', { class: 'zh', lang: 'zh-CN' }, o.zh), h('span', { class: 'py' }, o.py), h('span', { class: 'vi' }, o.vi),
      o.en ? h('span', { class: 'en', lang: 'en' }, o.en) : null),
    h('div', { class: 'phrase-tools' }, speakBtn(o.zh), starBtn({ k: phraseKey(o.zh), zh: o.zh, py: o.py, vi: o.vi, en: o.en })));
}

function consulateBox(c) {
  const box = h('section', { class: 'box' }, h('h2', {}, c.title), h('p', { class: 'en', lang: 'en' }, c.en),
    h('button', { type: 'button', class: 'btn wide', onclick: () => openBigCard({ zh: c.zh, py: c.py, vi: c.vi, en: c.en }) }, c.zh + ' · ' + c.py));
  if (c.phone) {
    box.append(tel(c.phone, '📞 ' + c.phone));
    if (c.address) box.append(h('p', {}, c.address));
    if (c.addressZh) box.append(h('button', { type: 'button', class: 'btn wide', onclick: () => openBigCard({ zh: c.addressZh, vi: c.address }) }, 'Đưa địa chỉ cho tài xế'));
    return box;
  }
  const mine = store.cards().find((k) => k.title === c.title);
  if (mine) {
    if (mine.note && PHONE.test(mine.note)) { box.append(tel(mine.note, '📞 ' + mine.note)); return box; }
    if (mine.note) box.append(h('p', {}, mine.note));
  }
  box.append(h('p', { class: 'note' }, 'Số điện thoại: tự điền (lấy từ trang chính thức trước chuyến đi).'),
    h('a', { class: 'btn wide', href: '#/m/new?title=' + encodeURIComponent(c.title) }, 'Tự điền số vào thẻ riêng'));
  return box;
}

export function render(root) {
  const { numbers, consulate, hotline, words, cards } = EMERGENCY;
  root.append(backLink('#/s', 'Tình huống'), h('h1', {}, '🆘 Khẩn cấp'),
    h('div', {}, numbers.map((n) => h('div', { class: 'num-row' },
      h('a', { class: 'num', href: 'tel:' + n.num }, n.num),
      h('a', { class: 'grow', href: 'tel:' + n.num }, h('strong', {}, n.vi), h('span', { class: 'en', lang: 'en' }, n.en)),
      speakBtn(n.zh)))),
    h('section', { class: 'box' }, h('h2', {}, hotline.title), tel(hotline.phone, '📞 ' + hotline.phone), h('p', { class: 'note small' }, 'Số Việt Nam, cần gọi quốc tế. Nguồn: ' + hotline.source)),
    consulateBox(consulate),
    h('h2', {}, 'Tình huống cần gấp'),
    ...cards.map((c) => h('section', { class: 'box em-card' },
      h('h3', {}, c.icon + ' ' + c.title),
      h('ol', {}, c.first.map((s) => h('li', {}, s))),
      line(c),
      h('a', { href: '#/s/' + c.scenario }, 'Xem đầy đủ'))),
    h('h2', {}, 'Phải nhớ'),
    h('div', { class: 'list' }, words.map((w) => h('div', {}, line(w), h('span', { class: 'tip' }, w.tip)))));
}
