import { POINT } from '../data/index.js';
import { h } from '../lib/dom.js';
import { openBigCard } from './bigcard.js';

export function render(root) {
  root.append(h('h1', {}, 'Chỉ tay'), h('p', { class: 'note' }, 'Chạm vào thẻ rồi đưa màn hình cho người Trung Quốc xem.'),
    h('div', { class: 'grid point-grid' }, POINT.map((p) => h('button', {
      type: 'button', class: 'tile point', onclick: () => openBigCard({ emoji: p.icon, zh: p.zh, py: p.py, vi: p.vi, en: p.en, extra: p.say }),
    }, h('span', { class: 'big-ico' }, p.icon), h('span', { class: 'point-zh', lang: 'zh-CN' }, p.zh), h('span', { class: 'sub' }, p.vi), p.en ? h('span', { class: 'sub en', lang: 'en' }, p.en) : null))));
}
