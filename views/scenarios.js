import { SPECIALS, PLACES, GROUPS, SCENARIOS, STAGES } from '../data/index.js';
import { stripVi, stripTone, hasHan } from '../lib/text.js';
import { createScenarioSearch, createPlaceSearch } from '../lib/scsearch.js';
import { h, clear } from '../lib/dom.js';
import { openBigCard } from './bigcard.js';
import { speakBtn, starBtn, phraseKey, backLink, emptyNote, offlineBox } from './common.js';

const search = createScenarioSearch({ stripVi, stripTone, hasHan });
const searchPlaces = createPlaceSearch({ stripVi, stripTone, hasHan });
const byId = new Map(SCENARIOS.map((s) => [s.id, s]));
let openStage = null;

function scenarioRow(sc, snippet) {
  return h('a', { class: 'row link', href: '#/s/' + sc.id },
    h('span', { class: 'ico' }, sc.icon || '•'),
    h('span', { class: 'grow' },
      h('span', { class: 'title' }, sc.title),
      snippet ? h('span', { class: 'sub', lang: 'zh-CN' }, snippet) : null),
    sc.kind === 'trouble' ? h('span', { class: 'tag trouble' }, 'Sự cố') : null);
}

function phraseRow(ph) {
  return h('div', { class: 'phrase' },
    h('button', { type: 'button', class: 'phrase-main', onclick: () => openBigCard(ph) },
      h('span', { class: 'zh', lang: 'zh-CN' }, ph.zh),
      h('span', { class: 'py' }, ph.py),
      h('span', { class: 'vi' }, ph.vi),
      ph.en ? h('span', { class: 'en', lang: 'en' }, ph.en) : null),
    h('div', { class: 'phrase-tools' }, speakBtn(ph.zh), starBtn({ k: phraseKey(ph.zh), zh: ph.zh, py: ph.py, vi: ph.vi, en: ph.en })));
}

function renderHome(root) {
  const results = h('div', { class: 'results', hidden: true });
  const main = h('div', {});
  const box = h('input', {
    type: 'search', class: 'search', placeholder: 'Tìm: "nhà vệ sinh", toilet, 厕所, ceshuo…', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Tìm tình huống',
    oninput: () => {
      const q = box.value;
      const found = search(SCENARIOS, q);
      const spots = searchPlaces(PLACES.cities, q);
      const goods = SPECIALS.flatMap((g) => searchPlaces([{ zh: '', py: '', vi: '', places: g.items }], q, 6).map((r) => ({ g, i: r.place })));
      main.hidden = !!q.trim();
      results.hidden = !q.trim();
      clear(results);
      if (q.trim()) {
        if (!found.length && !spots.length && !goods.length) results.append(emptyNote('Không thấy. Thử từ khác, tiếng Việt không dấu hoặc pinyin.'));
        for (const f of found) results.append(scenarioRow(f.sc, f.hit && f.hit.zh));
        for (const s of spots) { const o = s.place || s.city; results.append(h('a', { class: 'row link', href: '#/l/' + o.id }, h('span', { class: 'grow' }, h('span', { class: 'title' }, '📍 ' + o.vi + ' — ' + o.zh)))); }
        for (const { g, i } of goods) results.append(h('a', { class: 'row link', href: `#/t/${g.id}/${encodeURIComponent(i.zh)}` }, h('span', { class: 'grow' }, h('span', { class: 'title' }, `${g.icon} ${i.vi} — ${i.zh}`))));
      }
    },
  });
  if (STAGES && STAGES.length) {
    const panel = h('div', { class: 'stage-panel' });
    const fill = () => {
      clear(panel);
      const st = STAGES.find((s) => s.id === openStage);
      panel.hidden = !st;
      if (st) for (const id of st.scenarios) { const sc = byId.get(id); if (sc) panel.append(scenarioRow(sc)); }
    };
    const chips = h('div', { class: 'chips' });
    const paint = () => {
      clear(chips);
      for (const st of STAGES) {
        chips.append(h('button', { type: 'button', class: 'chip' + (openStage === st.id ? ' on' : ''), onclick: () => { openStage = openStage === st.id ? null : st.id; paint(); fill(); } }, (st.icon ? st.icon + ' ' : '') + st.title));
      }
    };
    paint(); fill();
    main.append(h('h2', {}, 'Theo chặng'), chips, panel);
  }
  main.append(h('h2', {}, 'Theo nhóm'), h('div', { class: 'grid' }, GROUPS.map((g) => {
    const n = SCENARIOS.filter((s) => s.group === g.id).length;
    return h('a', { class: 'tile', href: '#/s/g/' + g.id }, h('span', { class: 'big-ico' }, g.icon), h('span', { class: 'tile-title' }, g.title), h('span', { class: 'sub' }, n + ' tình huống'));
  })));
  root.append(offlineBox(true), h('a', { class: 'sos-btn', href: '#/e' }, '🆘 Khẩn cấp · 110 · 120 · 119'), h('a', { class: 'sos-btn places-btn', href: '#/l' }, '🗺️ Địa danh & cần biết'), h('a', { class: 'sos-btn places-btn', href: '#/t' }, '🍜 Món ăn, quả, bánh, đặc sản, rượu, hoa, chợ đêm'), h('a', { class: 'sos-btn places-btn', href: '#/c' }, '🧮 Máy tính giá'), h('a', { class: 'sos-btn places-btn', href: '#/a' }, '📷 Chụp ảnh bằng máy Sony'), h('h1', {}, 'Tình huống'), box, results, main);
}

function renderGroup(root, gid) {
  const g = GROUPS.find((x) => x.id === gid);
  if (!g) return renderHome(root);
  root.append(backLink('#/s', 'Tình huống'), h('h1', {}, g.icon + ' ' + g.title),
    h('div', { class: 'list' }, SCENARIOS.filter((s) => s.group === gid).map((s) => scenarioRow(s))));
}

function renderScenario(root, id) {
  const sc = byId.get(id);
  if (!sc) return renderHome(root);
  root.append(backLink('#/s/g/' + sc.group, GROUPS.find((g) => g.id === sc.group)?.title || 'nhóm'), h('h1', {}, (sc.icon || '') + ' ' + sc.title));
  if (sc.kind === 'trouble') {
    if (sc.signs) root.append(h('section', { class: 'box signs' }, h('h2', {}, 'Dấu hiệu'), h('p', {}, sc.signs)));
    if (sc.steps?.length) root.append(h('section', { class: 'box steps' }, h('h2', {}, 'Làm gì'), h('ol', {}, sc.steps.map((s) => h('li', {}, s)))));
  }
  root.append(h('div', { class: 'phrases' }, sc.phrases.map((ph) => h('div', { class: 'qa' },
    phraseRow(ph),
    ph.r?.length ? h('div', { class: 'replies' }, h('div', { class: 'replies-label' }, 'Có thể nghe thấy'), ph.r.map(phraseRow)) : null))));
}

export function render(root, params = []) {
  if (params[0] === 'g' && params[1]) return renderGroup(root, params[1]);
  if (params[0]) return renderScenario(root, params[0]);
  return renderHome(root);
}
