import PHOTO from '../data/photo.js';
import { h } from '../lib/dom.js';
import { backLink } from './common.js';

const list = (lines) => h('ul', {}, lines.map((l) => h('li', {}, l)));

export function render(root) {
  root.append(backLink('#/s', 'Tình huống'), h('h1', {}, '📷 Chụp ảnh bằng máy Sony'),
    ...PHOTO.sections.map((s) => h('details', { class: 'pl-gen', open: true }, h('summary', {}, s.icon + ' ' + s.title), list(s.lines))),
    h('h2', {}, 'Căn góc theo lưới'),
    h('p', { class: 'note' }, 'Vòng vàng là chỗ đặt mắt hoặc người. Ảnh mẫu tạo bằng AI, không phải người thật.'),
    ...PHOTO.frames.map((f) => h('section', { class: 'pl-gen ph-frame' }, h('h3', {}, f.title), h('img', { src: `photo/${f.img}`, alt: 'Hình minh họa: ' + f.title }), list(f.lines))),
    h('h2', {}, 'Thông số để bắt đầu'),
    ...PHOTO.settings.map(([what, mode, speed, iso]) => h('div', { class: 'pl-gen ph-set' }, h('b', {}, what), h('span', {}, mode), h('span', {}, 'Tốc độ ' + speed), h('span', {}, iso))),
    h('h2', {}, 'Mẹo nhanh'), list(PHOTO.tips),
    h('a', { class: 'row link', href: '#/s/sight-photo' }, h('span', { class: 'ico' }, '💬'), h('span', { class: 'grow' }, h('span', { class: 'title' }, 'Câu tiếng Trung nhờ chụp ảnh'))),
    h('p', { class: 'note small' }, 'Tên menu lấy từ hướng dẫn của Sony, có thể khác theo đời máy. Thông số là mức gợi ý ban đầu. Nguồn: ', PHOTO.sources.map(([t, u], i) => [i ? ' · ' : '', h('a', { href: u, target: '_blank', rel: 'noopener' }, h('u', {}, t))])));
}
