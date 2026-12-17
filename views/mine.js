import { h, clear } from '../lib/dom.js';
import * as store from '../lib/store.js';
import { openBigCard } from './bigcard.js';
import { speakBtn, offline, toast } from './common.js';

function favRow(f, repaint) {
  return h('div', { class: 'phrase' },
    h('button', { type: 'button', class: 'phrase-main', onclick: () => openBigCard(f) },
      h('span', { class: 'zh', lang: 'zh-CN' }, f.zh), f.py ? h('span', { class: 'py' }, f.py) : null, f.vi ? h('span', { class: 'vi' }, f.vi) : null, f.en ? h('span', { class: 'en', lang: 'en' }, f.en) : null),
    h('div', { class: 'phrase-tools' }, speakBtn(f.zh),
      h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Bỏ lưu', onclick: () => { store.toggleFav(f); repaint(); } }, '✕')));
}

function cardForm(card, done) {
  const title = h('input', { type: 'text', class: 'field', placeholder: 'Tên thẻ (vd: Khách sạn)', value: card?.title || '', maxlength: '80', 'aria-label': 'Tên thẻ' });
  const zh = h('textarea', { class: 'field', rows: '3', placeholder: 'Chữ Trung (không bắt buộc), vd: tên và địa chỉ', 'aria-label': 'Chữ Trung', lang: 'zh-CN' });
  zh.value = card?.zh || '';
  const note = h('textarea', { class: 'field', rows: '2', placeholder: 'Ghi chú (không bắt buộc)', 'aria-label': 'Ghi chú' });
  note.value = card?.note || '';
  const err = h('p', { class: 'note err' });
  return h('form', { class: 'box card-form', onsubmit: (e) => {
    e.preventDefault();
    if (!title.value.trim() && !zh.value.trim()) { err.textContent = 'Hãy nhập tên thẻ hoặc chữ Trung.'; return; }
    store.saveCard({ id: card?.id, title: title.value, zh: zh.value, note: note.value });
    done();
  } }, title, zh, note, err,
  h('div', { class: 'btn-row' }, h('button', { type: 'submit', class: 'btn primary' }, 'Lưu thẻ'), h('button', { type: 'button', class: 'btn', onclick: () => done() }, 'Hủy')));
}

// Preset for the "we got separated" card: the user adds the other person's number after the colon.
const LOST = { title: 'Lạc nhau: xin gọi giúp số này', zh: '我和同伴走散了，请帮我打这个电话：+84 ', note: 'Điền số của người đi cùng vào cuối dòng chữ Trung. Điểm hẹn nếu lạc: …' };

function showCard(c) {
  openBigCard({ zh: c.zh || c.title, vi: c.zh ? c.title : '', note: c.note });
}

export function render(root, params = []) {
  const favBox = h('div', { class: 'list' });
  const cardBox = h('div', { class: 'list' });
  const formBox = h('div', {});
  let confirmId = null;

  const paintFav = () => {
    clear(favBox);
    const fs = store.favs();
    if (!fs.length) favBox.append(h('p', { class: 'note' }, 'Chưa có gì. Bấm ☆ ở câu hoặc từ để lưu vào đây.'));
    for (const f of fs) favBox.append(favRow(f, paintFav));
  };
  const closeForm = () => { clear(formBox); paintCards(); };
  const openForm = (card) => { clear(formBox); formBox.append(cardForm(card, closeForm)); formBox.scrollIntoView?.({ block: 'nearest' }); };
  const paintCards = () => {
    clear(cardBox);
    const cs = store.cards();
    if (!cs.length) cardBox.append(h('p', { class: 'note' }, 'Chưa có thẻ riêng. Thêm tên và địa chỉ khách sạn bằng chữ Trung để đưa cho tài xế.'));
    for (const c of cs) {
      cardBox.append(h('div', { class: 'phrase card-item' },
        h('button', { type: 'button', class: 'phrase-main', onclick: () => showCard(c) },
          h('span', { class: 'title' }, c.title || c.zh), c.zh && c.title ? h('span', { class: 'zh small', lang: 'zh-CN' }, c.zh) : null, c.note ? h('span', { class: 'sub' }, c.note) : null),
        h('div', { class: 'phrase-tools' },
          h('button', { type: 'button', class: 'btn small', onclick: () => openForm(c) }, 'Sửa'),
          h('button', { type: 'button', class: 'btn small' + (confirmId === c.id ? ' danger' : ''), onclick: () => {
            if (confirmId === c.id) { store.deleteCard(c.id); confirmId = null; } else confirmId = c.id;
            paintCards();
          } }, confirmId === c.id ? 'Chắc chắn xóa?' : 'Xóa'))));
    }
  };

  // Move private cards to the other phone: copy the text here, send it by any chat app, paste and import there.
  const xfer = h('textarea', { class: 'field', rows: '3', placeholder: 'Dán đoạn chữ lấy từ máy kia vào đây rồi bấm Nhập', 'aria-label': 'Đoạn chữ chứa các thẻ' });
  const xferBox = h('div', { class: 'box' },
    h('p', { class: 'note small' }, 'Để hai máy có cùng thẻ: bấm Xuất, gửi đoạn chữ sang máy kia (Zalo, AirDrop…), ở máy kia dán vào và bấm Nhập. Cũng dùng để sao lưu.'),
    xfer,
    h('div', { class: 'btn-row' },
      h('button', { type: 'button', class: 'btn', onclick: () => {
        xfer.value = store.exportCards(); xfer.select();
        (navigator.clipboard?.writeText(xfer.value) || Promise.reject()).then(() => toast('Đã sao chép'), () => toast('Hãy tự sao chép đoạn chữ trong ô'));
      } }, 'Xuất'),
      h('button', { type: 'button', class: 'btn', onclick: () => {
        try { const n = store.importCards(xfer.value); xfer.value = ''; paintCards(); toast('Đã nhập ' + n + ' thẻ'); } catch { toast('Đoạn chữ không đúng. Hãy dán nguyên đoạn đã xuất.'); }
      } }, 'Nhập')));

  const ver = h('span', {}, '…');
  const offNote = h('p', { class: 'note offline' });
  const paintOffline = () => {
    if (!offNote.isConnected && offNote.dataset.mounted) { offline.listeners.delete(paintOffline); return; }
    offNote.dataset.mounted = '1';
    offNote.classList.toggle('ok', offline.ready);
    offNote.textContent = offline.ready ? (window.Capacitor ? 'Đã cài sẵn trong app, dùng không cần mạng' : 'Đã sẵn sàng dùng không cần mạng') : 'Đang tải dữ liệu để dùng không cần mạng…';
    ver.textContent = offline.version || ver.textContent;
  };
  offline.listeners.add(paintOffline);
  if (!offline.version) fetch('precache.json').then((r) => (r.ok ? r.json() : null)).then((j) => { if (!offline.version) ver.textContent = j?.version ? String(j.version) : 'không rõ'; }).catch(() => { if (!offline.version) ver.textContent = 'không rõ'; });
  paintOffline();

  paintFav(); paintCards();
  root.append(h('h1', {}, 'Của tôi'),
    offNote,
    h('h2', {}, 'Đã lưu'), favBox,
    h('h2', {}, 'Thẻ riêng'), h('p', { class: 'note small' }, 'Chỉ lưu trên máy này, không gửi đi đâu.'), cardBox, formBox,
    h('button', { type: 'button', class: 'btn primary wide', onclick: () => openForm(null) }, '+ Thêm thẻ (vd: khách sạn từng đêm)'),
    h('button', { type: 'button', class: 'btn wide', onclick: () => openForm(LOST) }, '+ Thẻ "lạc nhau"'),
    xferBox,
    h('h2', {}, 'Giới thiệu'),
    h('div', { class: 'box about' },
      h('p', {}, 'Từ điển: CVDICT của Phong Phan, giấy phép CC BY-SA 4.0, dựa trên CC-CEDICT.'),
      h('p', {}, 'https://github.com/ph0ngp/CVDICT'),
      h('p', {}, 'Nghĩa trong từ điển là bản dịch máy, chỉ để tham khảo. Tiếng đọc do máy tính tạo ra.'),
      h('p', {}, 'Nếu không thấy nút 🔊: cài giọng đọc tiếng Trung trong cài đặt của điện thoại. Nên tải sẵn gói tiếng Trung và tiếng Việt trong Google Dịch.'),
      h('p', {}, 'Phiên bản: ', ver)));
  // #/m/new?title=… opens the card form with that title (used by the emergency page)
  const pre = /^new\?title=(.*)$/.exec(params[0] || '');
  if (pre) openForm({ title: pre[1] });
}
