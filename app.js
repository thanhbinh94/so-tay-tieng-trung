import { h, clear } from './lib/dom.js';
import { isOpen, closeBigCard } from './views/bigcard.js';
import { setOffline } from './views/common.js';
import { backAction, isHome } from './lib/back.js';

const TABS = [
  { id: 's', label: 'Tình huống', icon: '💬', load: () => import('./views/scenarios.js') },
  { id: 'p', label: 'Chỉ tay', icon: '👉', load: () => import('./views/point.js') },
  { id: 'v', label: 'Từ vựng', icon: '📚', load: () => import('./views/vocab.js') },
  { id: 'd', label: 'Từ điển', icon: '🔍', load: () => import('./views/dict.js') },
  { id: 'm', label: 'Của tôi', icon: '⭐', load: () => import('./views/mine.js') },
];
// Not a tab: the emergency page, shown under the 's' tab.
const EMERGENCY_ROUTE = { id: 'e', highlight: 's', load: () => import('./views/emergency.js') };
const PLACES_ROUTE = { id: 'l', highlight: 's', load: () => import('./views/places.js') };

const PRICE_ROUTE = { id: 'c', highlight: 's', load: () => import('./views/price.js') };

const SPECIALS_ROUTE = { id: 't', highlight: 's', load: () => import('./views/specials.js') };

const PHOTO_ROUTE = { id: 'a', highlight: 's', load: () => import('./views/photo.js') };

const view = document.getElementById('view');
const tabs = document.getElementById('tabs');
const tabEls = new Map();
for (const t of TABS) {
  const a = h('a', { class: 'tab', href: '#/' + t.id, 'aria-label': t.label }, h('span', { class: 'tab-ico', 'aria-hidden': 'true' }, t.icon), h('span', { class: 'tab-label' }, t.label));
  a.addEventListener('click', () => { if (location.hash === a.getAttribute('href')) window.scrollTo(0, 0); });
  tabEls.set(t.id, a);
  tabs.append(a);
}

// Capacitor (Android): the native Back button must walk the app's own history instead of exiting.
const capApp = window.Capacitor?.Plugins?.App;
if (capApp?.addListener) {
  capApp.addListener('backButton', () => {
    const a = backAction({ cardOpen: isOpen(), hash: location.hash });
    if (a === 'close-card') closeBigCard();
    else if (a === 'history-back') history.back();
    else if (a === 'home') location.hash = '#/s';
    else capApp.exitApp();
  });
}

export function parse(hash) {
  const parts = String(hash || '').replace(/^#\/?/, '').split('/').filter(Boolean).map((x) => { try { return decodeURIComponent(x); } catch { return x; } });
  const tab = parts[0] === 'e' ? EMERGENCY_ROUTE : parts[0] === 'l' ? PLACES_ROUTE : parts[0] === 'c' ? PRICE_ROUTE : parts[0] === 't' ? SPECIALS_ROUTE : parts[0] === 'a' ? PHOTO_ROUTE : TABS.find((t) => t.id === parts[0]) || TABS[0];
  return { tab, params: parts.slice(1) };
}

let token = 0;
async function route() {
  if (isOpen()) closeBigCard(true);
  const my = ++token;
  const { tab, params } = parse(location.hash);
  for (const [id, a] of tabEls) { a.classList.toggle('on', id === (tab.highlight || tab.id)); if (id === (tab.highlight || tab.id)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
  try {
    const mod = await tab.load();
    if (my !== token) return;
    clear(view);
    mod.render(view, params);
    window.scrollTo(0, 0);
    mod.afterScroll?.(params); // after the reset above, so a view can scroll to its own target
  } catch (e) {
    if (my !== token) return;
    clear(view);
    view.append(h('p', { class: 'note err' }, 'Không mở được mục này. Hãy tắt và mở lại app.'));
    console.error(e);
  }
}

window.addEventListener('hashchange', route);
route();

// ---- offline: service worker, "ready" flag, and taking over a new version at a quiet moment ----
const PREFIX = 'sotay-';

// Version of a sotay-* cache that holds the completion marker, or ''.
async function readyVersion(scope) {
  try {
    const marker = new URL('__complete__', scope).href;
    for (const k of await caches.keys()) {
      if (k.startsWith(PREFIX) && (await (await caches.open(k)).match(marker))) return k.slice(PREFIX.length);
    }
  } catch { /* ignore */ }
  return '';
}

// "Đã tải 40 trên 64 tệp" for the release being downloaded, or ''.
async function downloadProgress() {
  try {
    const { version, files } = await (await fetch('precache.json')).json();
    if (!(await caches.has(PREFIX + version))) return '';
    const n = (await (await caches.open(PREFIX + version)).keys()).length;
    return `Đã tải ${Math.min(n, files.length)} trên ${files.length} tệp`;
  } catch { return ''; }
}

function startServiceWorker() {
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  const home = () => isHome(location.hash, isOpen());

  const tryUpdate = (reg) => {
    if (reg.waiting && navigator.serviceWorker.controller && home()) reg.waiting.postMessage({ type: 'skip-waiting' });
  };
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController && !navigator.serviceWorker.controller) return;
    if (!hadController) { refreshReady(); return; } // first install claimed the page: nothing to reload
    let again = false;
    try { again = Date.now() - Number(sessionStorage.getItem('sotay-reload') || 0) < 15000; } catch { /* ignore */ }
    if (reloaded || again) return; // never loop
    reloaded = true;
    try { sessionStorage.setItem('sotay-reload', String(Date.now())); } catch { /* ignore */ }
    location.reload();
  });

  let regRef = null;
  const refreshReady = async () => {
    if (!regRef) return;
    const v = await readyVersion(regRef.scope);
    setOffline(!!v, v);
  };

  navigator.serviceWorker.register('sw.js').then(async (reg) => {
    regRef = reg;
    const watch = (w) => w.addEventListener('statechange', () => { if (w.state === 'installed' || w.state === 'activated') { tryUpdate(reg); refreshReady(); } });
    reg.addEventListener('updatefound', () => reg.installing && watch(reg.installing));
    if (reg.installing) watch(reg.installing);
    window.addEventListener('hashchange', () => tryUpdate(reg));
    tryUpdate(reg);
    // Never wait for navigator.serviceWorker.ready here: it stays pending forever when the install fails.
    // Give up after 40 looks (2 minutes) without a new file, or as soon as the install has failed.
    let last = '';
    for (let still = 0; still < 40;) {
      if (await readyVersion(reg.scope)) { await refreshReady(); return; }
      const progress = await downloadProgress();
      if (!reg.installing && !reg.waiting && !reg.active) { setOffline(false, '', { failed: true, progress }); return; }
      if (progress !== last) { last = progress; still = 0; } else still++;
      setOffline(false, '', { progress });
      await new Promise((r) => setTimeout(r, 3000));
    }
    setOffline(false, '', { failed: true, progress: last });
  }).catch(() => setOffline(false, '', { failed: true }));
}

if (window.Capacitor) setOffline(true, ''); // data ships inside the APK
else if ('serviceWorker' in navigator && location.protocol !== 'file:') startServiceWorker();
else setOffline(false, '', { failed: true });
