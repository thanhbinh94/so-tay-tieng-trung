import { h, clear } from '../lib/dom.js';
import { yuanReading, parseYuan, parseRate, rateLooksRight } from '../lib/price.js';
import { canSay } from '../lib/audio.js';
import { openBigCard } from './bigcard.js';
import { speakBtn, backLink } from './common.js';

const RATE_KEY = 'sotay.rate'; // VND for 1 yuan, typed by the user, kept on this device

export function render(root) {
  let saved = '';
  try { saved = localStorage.getItem(RATE_KEY) || ''; } catch { /* ignore */ }
  const out = h('div', { class: 'box price-out', 'aria-live': 'polite' });
  const price = h('input', { type: 'text', inputmode: 'decimal', class: 'field price-in', placeholder: 'Giá (tệ), vd 128', 'aria-label': 'Giá bằng tệ', autocomplete: 'off' });
  const rate = h('input', { type: 'text', inputmode: 'decimal', class: 'field', placeholder: '1 tệ = ? đồng (tự nhập, vd 3700)', 'aria-label': 'Tỷ giá: 1 tệ bằng bao nhiêu đồng', value: saved, autocomplete: 'off' });
  const noVoice = h('p', { class: 'note small', hidden: true }, 'Máy chưa có giọng đọc tiếng Trung nên chưa có nút nghe. Hãy cài giọng tiếng Trung trong cài đặt chuyển văn bản thành giọng nói của điện thoại.');
  const paint = () => {
    clear(out);
    const r = yuanReading(parseYuan(price.value));
    if (!r) { out.append(h('p', { class: 'note' }, price.value.trim() ? 'Hãy nhập một số lớn hơn 0.' : 'Gõ giá, hoặc đưa máy cho người bán gõ giá của họ.')); return; }
    const yuan = Math.round(parseYuan(price.value) * 10) / 10;
    const k = parseRate(rate.value);
    const vnd = rateLooksRight(k) ? '≈ ' + Math.round(yuan * k).toLocaleString('vi-VN') + ' đ' : '';
    out.append(...[h('div', { class: 'price-big' }, '¥ ' + yuan),
      h('div', { class: 'zh', lang: 'zh-CN' }, r.zh), h('div', { class: 'py' }, r.py),
      vnd ? h('div', { class: 'vi' }, vnd) : null,
      rate.value.trim() && !vnd ? h('p', { class: 'note err' }, 'Tỷ giá có vẻ không đúng, hãy kiểm tra lại') : null,
      h('div', { class: 'btn-row' },
        h('button', { type: 'button', class: 'btn primary', onclick: () => openBigCard({ zh: '¥ ' + yuan, py: r.zh, say: r.zh }) }, 'Phóng to cho người bán xem'),
        speakBtn(r.zh)), noVoice].filter(Boolean)); // append() would print a null
    canSay(r.zh).then((ok) => { noVoice.hidden = ok; }, () => {});
  };
  price.addEventListener('input', paint);
  rate.addEventListener('input', () => { try { localStorage.setItem(RATE_KEY, rate.value.trim()); } catch { /* ignore */ } paint(); });
  paint();
  root.append(backLink('#/s', 'Tình huống'), h('h1', {}, '🧮 Máy tính giá'), price, out,
    h('h2', {}, 'Tỷ giá'), rate, h('p', { class: 'note small' }, 'App không có mạng nên không tự biết tỷ giá. Xem tỷ giá trước chuyến đi rồi nhập vào đây; máy sẽ nhớ.'));
}
