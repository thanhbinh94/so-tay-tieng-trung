import { SPECIALS, REGIONS, PLACES } from '../data/index.js';
import IMG from '../data/specials-img.js';
import { stripVi, stripTone, hasHan } from '../lib/text.js';
import { createPlaceSearch } from '../lib/scsearch.js';
import { h, clear } from '../lib/dom.js';
import { openBigCard } from './bigcard.js';
import { speakBtn, starBtn, phraseKey, backLink, emptyNote } from './common.js';

const WANT = { zh: '我要这个。', py: 'Wǒ yào zhège.', vi: 'Tôi lấy cái này.' };
const dishes = new Map(SPECIALS.flatMap((g) => g.items.map((i) => [i.zh, { g, i }])));
const search = createPlaceSearch({ stripVi, stripTone, hasHan });
const find = (items, q) => search([{ zh: '', py: '', vi: '', places: items }], q, items.length).map((r) => r.place);

// Kept while the app is open, so Back returns to the same list.
const pick = { region: '', jan: false, star: true };

function row(g, i) {
  const im = IMG[i.zh];
  const src = im && 'img/' + im.file;
  return h('div', { class: 'phrase sp-row', id: 'sp-' + i.zh },
    h('button', { type: 'button', class: 'phrase-main', onclick: () => openBigCard({ zh: i.zh, py: i.py, vi: i.vi, en: i.en, lead: i.foods ? PLACES.helper : WANT, img: src, note: i.note + (im ? `\n${im.sim ? 'Ảnh tương tự' : 'Ảnh minh họa'}: ${im.by}, ${im.lic}` : '') }) },
      src ? h('img', { class: 'sp-img', src, alt: i.vi, loading: 'lazy', width: 400, height: 300 }) : h('span', { class: 'sp-img none' }, 'Chưa có ảnh'),
      h('span', { class: 'zh small', lang: 'zh-CN' }, i.zh), h('span', { class: 'py' }, i.py), h('span', { class: 'vi' }, i.vi),
      im?.sim ? h('span', { class: 'sp-sim' }, 'Ảnh tương tự') : null,
      i.star ? h('span', { class: 'sp-star' }, '⭐ Đặc sản vùng') : null,
      i.jan ? h('span', { class: 'sp-jan' }, 'Có vào tháng 1') : null,
      h('span', { class: 'note' }, i.note)),
    h('div', { class: 'phrase-tools' }, src && !im.sim ? null : h('a', { class: 'sp-find', href: 'https://image.baidu.com/search/index?tn=baiduimage&word=' + encodeURIComponent(i.zh), target: '_blank', rel: 'noopener' }, '🔍 Tìm ảnh'), speakBtn(i.zh), starBtn({ k: phraseKey(i.zh), zh: i.zh, py: i.py, vi: i.vi, en: i.en })),
    i.foods ? h('div', { class: 'sp-foods' }, h('b', {}, 'Món thường có'), i.foods.map((zh) => { const d = dishes.get(zh); return h('a', { class: 'chip', href: `#/t/${d.g.id}/${encodeURIComponent(zh)}` }, IMG[zh] ? h('img', { src: 'img/' + IMG[zh].file, alt: '', loading: 'lazy', width: 40, height: 40 }) : null, h('span', {}, d.i.vi, h('span', { lang: 'zh-CN' }, zh))); })) : null);
}

export function render(root, params = []) {
  const g = SPECIALS.find((x) => x.id === params[0]) || SPECIALS[0];
  const hasJan = g.items.some((i) => i.jan);
  const hasStar = g.items.some((i) => i.star);
  const chips = h('div', { class: 'chips sp-scroll' });
  const list = h('div', {});
  const chip = (on, text, onclick) => h('button', { type: 'button', class: 'chip' + (on ? ' on' : ''), 'aria-pressed': on ? 'true' : 'false', onclick }, text);
  const box = h('input', { type: 'search', class: 'search', placeholder: 'Tìm trong ' + g.title.toLowerCase() + '…', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Tìm đặc sản', oninput: () => paint() });
  const paint = () => {
    const set = (o) => () => { Object.assign(pick, o); paint(); };
    const x = chips.scrollLeft;
    clear(chips);
    if (hasStar) chips.append(chip(pick.star, '⭐ Chỉ đặc sản vùng', set({ star: !pick.star })));
    if (hasJan) chips.append(chip(pick.jan, '📅 Có vào tháng 1', set({ jan: !pick.jan })));
    chips.append(chip(!pick.region, 'Mọi vùng', set({ region: '' })),
      ...REGIONS.filter((r) => g.items.some((i) => i.region === r.id)).map((r) => chip(pick.region === r.id, r.icon + ' ' + r.title.replace(/ \(.*/, ''), set({ region: r.id }))));
    chips.scrollLeft = x;
    let items = box.value.trim() ? find(g.items, box.value) : g.items;
    if (pick.region) items = items.filter((i) => i.region === pick.region);
    if (pick.star && hasStar && !box.value.trim()) items = items.filter((i) => i.star);
    if (pick.jan && hasJan) items = items.filter((i) => i.jan);
    clear(list);
    if (!items.length) list.append(emptyNote('Không có mục nào khớp. Thử bỏ bớt bộ lọc.'));
    for (const r of REGIONS) {
      const part = items.filter((i) => i.region === r.id);
      if (part.length) list.append(h('h2', {}, `${r.icon} ${r.title} (${part.length})`), h('div', { class: 'list' }, part.map((i) => row(g, i))));
    }
  };
  // A link to one item must be able to scroll to it, whatever was filtered before.
  if (params[1]) Object.assign(pick, { region: '', jan: false, star: false });
  paint();
  root.append(backLink('#/s', 'Tình huống'), h('h1', {}, '🍜 Đặc sản theo vùng'),
    h('div', { class: 'chips sp-cats sp-scroll' }, SPECIALS.map((x) => h('a', { class: 'chip' + (x === g ? ' on' : ''), href: '#/t/' + x.id }, `${x.icon} ${x.title} (${x.items.length})`))),
    h('p', { class: 'note' }, g.id === 'cho' ? 'Chạm vào tên chợ để đưa tài xế xem, chạm vào món bên dưới để xem ảnh và cách đọc.' : 'Chạm vào món để đưa cho người bán xem. Vùng là nơi nổi tiếng nhất; mùa vụ chỉ để tham khảo.'),
    g.tip ? h('p', { class: 'note' }, g.tip) : null, box, h('h2', {}, 'Lọc theo vùng'), chips, list,
    h('p', { class: 'note' }, 'Trước khi mang thịt, phô mai, hoa quả, hoa tươi hoặc hạt về nước, hãy hỏi quy định kiểm dịch.'));
}

export function afterScroll(params = []) {
  document.querySelector('.sp-cats .on')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  const target = params[1] && document.getElementById('sp-' + params[1]);
  if (!target) return;
  target.scrollIntoView({ block: 'center' });
  target.classList.add('hl');
  setTimeout(() => target.classList.remove('hl'), 2500);
}
