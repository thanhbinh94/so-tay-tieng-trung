import { h, clear } from '../lib/dom.js';
import { yuanReading } from '../lib/price.js';
import { openBigCard } from './bigcard.js';
import { speakBtn, backLink } from './common.js';

const RATE_KEY = 'sotay.rate'; // VND for 1 yuan, typed by the user, kept on this device
const num = (s) => Number(String(s).replace(',', '.'));

export function render(root) {
  let saved = '';
  try { saved = localStorage.getItem(RATE_KEY) || ''; } catch { /* ignore */ }
  const out = h('div', { class: 'box price-out', 'aria-live': 'polite' });
  const price = h('input', { type: 'text', inputmode: 'decimal', class: 'field price-in', placeholder: 'Giá (tệ), vd 128', 'aria-label': 'Giá bằng tệ', autocomplete: 'off' });
  const rate = h('input', { type: 'text', inputmode: 'decimal', class: 'field', placeholder: '1 tệ = ? đồng (tự nhập, vd 3700)', 'aria-label': 'Tỷ giá: 1 tệ bằng bao nhiêu đồng', value: saved, autocomplete: 'off' });
  const paint = () => {
    clear(out);
    const r = yuanReading(num(price.value));
    if (!r) { out.append(h('p', { class: 'note' }, price.value.trim() ? 'Hãy nhập một số lớn hơn 0.' : 'Gõ giá, hoặc đưa máy cho người bán gõ giá của họ.')); return; }
    const yuan = Math.round(num(price.value) * 10) / 10;
    const k = num(rate.value);
    const vnd = k > 0 ? '≈ ' + Math.round(yuan * k).toLocaleString('vi-VN') + ' đ' : '';
    out.append(h('div', { class: 'price-big' }, '¥ ' + yuan),
      h('div', { class: 'zh', lang: 'zh-CN' }, r.zh), h('div', { class: 'py' }, r.py),
      vnd ? h('div', { class: 'vi' }, vnd) : null,
      h('div', { class: 'btn-row' },
        h('button', { type: 'button', class: 'btn primary', onclick: () => openBigCard({ zh: '¥ ' + yuan, py: r.zh + ' · ' + r.py, vi: vnd }) }, 'Phóng to cho người bán xem'),
        speakBtn(r.zh)));
  };
  price.addEventListener('input', paint);
  rate.addEventListener('input', () => { try { localStorage.setItem(RATE_KEY, rate.value.trim()); } catch { /* ignore */ } paint(); });
  paint();
  root.append(backLink('#/s', 'Tình huống'), h('h1', {}, '🧮 Máy tính giá'), price, out,
    h('h2', {}, 'Tỷ giá'), rate, h('p', { class: 'note small' }, 'App không có mạng nên không tự biết tỷ giá. Xem tỷ giá trước chuyến đi rồi nhập vào đây; máy sẽ nhớ.'));
}
