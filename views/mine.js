import { h, clear } from '../lib/dom.js';
import * as store from '../lib/store.js';
import { PLACES } from '../data/index.js';
import { MEET, getMeet, setMeet } from '../lib/meet.js';
import { openBigCard } from './bigcard.js';
import { speakBtn, offlineBox, offline, toast } from './common.js';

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
  const lost = zh.value.startsWith(LOST_HEAD);
  return h('form', { class: 'box card-form', onsubmit: (e) => {
    e.preventDefault();
    if (!title.value.trim() && !zh.value.trim()) { err.textContent = 'Hãy nhập tên thẻ hoặc chữ Trung.'; return; }
    store.saveCard({ id: card?.id, title: title.value, zh: zh.value, note: note.value });
    done();
  } }, title, zh, lost ? meetBox(zh) : null, zh.value.startsWith(HEALTH_HEAD) ? helpList(HEALTH_HELP) : null, note, err,
  h('div', { class: 'btn-row' }, h('button', { type: 'submit', class: 'btn primary' }, 'Lưu thẻ'), h('button', { type: 'button', class: 'btn', onclick: () => done() }, 'Hủy')));
}

// Preset for the "we got separated" card: the user adds the other person's number after the colon.
const LOST_HEAD = '我和同伴走散了';
const LOST = { title: 'Lạc nhau: xin gọi giúp số này', zh: LOST_HEAD + '，请帮我打这个电话：+84 \n微信号：\n如果联系不上，请带我去最近的派出所。' };
const LOST_HELP = [
  'Điền số của người đi cùng ngay sau +84 (bỏ số 0 đầu), và tên WeChat của họ sau 微信号：. Không có WeChat thì xóa dòng đó.',
  'eSIM chỉ có dữ liệu thì không nhận được cuộc gọi, và người Trung Quốc có thể không gọi được số Việt Nam. Vì vậy nên ghi thêm WeChat.',
  'Dòng cuối trên thẻ nhờ đưa bạn đến đồn công an gần nhất (派出所) nếu không liên lạc được.',
];
const HEALTH_HEAD = '过敏：';
const HEALTH = { title: 'Thẻ sức khỏe', zh: HEALTH_HEAD + '\n正在服用的药：\n血型：\n紧急联系人：' };
const HEALTH_HELP = [
  'Bốn dòng theo thứ tự: dị ứng, thuốc đang dùng, nhóm máu, người cần báo tin. Điền sau dấu hai chấm, dòng nào không cần thì xóa.',
  'Không dị ứng: 无. Penicillin: 青霉素. Hải sản: 海鲜. Đậu phộng: 花生. Tên thuốc ghi theo hoạt chất trên hộp thuốc.',
];
const helpList = (lines) => h('ul', { class: 'note small' }, lines.map((l) => h('li', {}, l)));

// Meeting point of the "we got separated" card: one Chinese sentence kept inside the card text.
function meetBox(zh) {
  const meet = h('input', { type: 'text', class: 'field', lang: 'zh-CN', placeholder: MEET[0] + '……' + MEET[1], value: getMeet(zh.value), 'aria-label': 'Điểm hẹn (tiếng Trung)' });
  const apply = () => { zh.value = setMeet(zh.value, meet.value); };
  const pick = h('select', { class: 'field', 'aria-label': 'Chọn nhanh địa điểm', onchange: () => { if (pick.value) { meet.value = pick.value; apply(); } } },
    h('option', { value: '' }, 'Chọn nhanh địa điểm…'),
    PLACES.cities.map((c) => h('optgroup', { label: c.vi }, c.places.filter((p) => p.kind !== 'food' && !/^河内/.test(p.zh)).map((p) => h('option', { value: p.zh }, p.vi + ' · ' + p.zh)))));
  meet.addEventListener('input', apply);
  return h('div', {}, h('p', { class: 'note' }, 'Điểm hẹn (tiếng Trung)'), meet, pick, helpList(LOST_HELP));
}

// The big card is read by Chinese people: only the Chinese text. Title and note stay in the list and the form.
function showCard(c) {
  openBigCard(c.zh ? { zh: c.zh } : { zh: c.title, note: c.note });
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
  const ask = h('div', {});
  const doImport = (copy) => {
    clear(ask);
    try {
      const { added, replaced } = store.importCards(xfer.value, copy);
      xfer.value = ''; paintCards(); toast('Đã nhập ' + (added + replaced) + ' thẻ, ghi đè ' + replaced + ' thẻ');
    } catch { toast('Đoạn chữ không đúng. Hãy dán nguyên đoạn đã xuất.'); }
  };
  const xferBox = h('div', { class: 'box' },
    h('p', { class: 'note small' }, 'Để hai máy có cùng thẻ: bấm Xuất, gửi đoạn chữ sang máy kia (Zalo, AirDrop…), ở máy kia dán vào và bấm Nhập. Cũng dùng để sao lưu.'),
    xfer,
    h('div', { class: 'btn-row' },
      h('button', { type: 'button', class: 'btn', onclick: () => {
        xfer.value = store.exportCards(); xfer.select();
        (navigator.clipboard?.writeText(xfer.value) || Promise.reject()).then(() => toast('Đã sao chép'), () => toast('Hãy tự sao chép đoạn chữ trong ô'));
      } }, 'Xuất'),
      h('button', { type: 'button', class: 'btn', onclick: () => {
        let dup;
        try { dup = store.importClashes(xfer.value); } catch { toast('Đoạn chữ không đúng. Hãy dán nguyên đoạn đã xuất.'); return; }
        clear(ask);
        if (!dup.length) { doImport(false); return; }
        ask.append(h('p', { class: 'note' }, 'Ghi đè thẻ cùng tên? Đã có trên máy này: ' + dup.join(', ')),
          h('div', { class: 'btn-row' },
            h('button', { type: 'button', class: 'btn danger', onclick: () => doImport(false) }, 'Ghi đè'),
            h('button', { type: 'button', class: 'btn', onclick: () => doImport(true) }, 'Nhập thành bản sao'),
            h('button', { type: 'button', class: 'btn', onclick: () => clear(ask) }, 'Hủy')));
      } }, 'Nhập')), ask);

  const ver = h('span', {}, '…');
  const offNote = offlineBox(false, () => { ver.textContent = offline.version || ver.textContent; });
  if (!offline.version) fetch('precache.json').then((r) => (r.ok ? r.json() : null)).then((j) => { if (!offline.version) ver.textContent = j?.version ? String(j.version) : 'không rõ'; }).catch(() => { if (!offline.version) ver.textContent = 'không rõ'; });

  paintFav(); paintCards();
  root.append(h('h1', {}, 'Của tôi'),
    offNote,
    h('h2', {}, 'Đã lưu'), favBox,
    h('h2', {}, 'Thẻ riêng'), h('p', { class: 'note small' }, 'Chỉ lưu trên máy này, không gửi đi đâu.'), cardBox, formBox,
    h('button', { type: 'button', class: 'btn primary wide', onclick: () => openForm(null) }, '+ Thêm thẻ (vd: khách sạn từng đêm)'),
    h('button', { type: 'button', class: 'btn wide', onclick: () => openForm(LOST) }, '+ Thẻ "lạc nhau"'),
    h('button', { type: 'button', class: 'btn wide', onclick: () => openForm(HEALTH) }, '+ Thẻ sức khỏe'),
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
