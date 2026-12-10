// Playback: bundled clip (audio/index.json + packs) -> Capacitor TTS -> device speechSynthesis.
// iOS only lets audio start inside the tap that asked for it, so say() calls play() synchronously
// whenever it can (pack already in memory) and otherwise unlocks the shared element with a silent clip.
const MAX_PACKS = 6;
// 64 samples of 8 kHz 8-bit silence
const SILENT = 'data:audio/wav;base64,UklGRmQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';

let indexP = null;
let indexData = null; // set once audio/index.json has loaded, so say() can look clips up synchronously
const packs = new Map(); // n -> { p: Promise<ArrayBuffer>, buf: ArrayBuffer|null }, insertion order = LRU order
let el = null;
let curUrl = null;
let seq = 0;
let capP = null;
let voiceOk = false;
const voiceListeners = new Set();
let voiceHooked = false;

function loadIndex() {
  if (!indexP) {
    indexP = fetch('audio/index.json')
      .then((r) => (r.ok ? r.json() : {}))
      .then((j) => (j && typeof j === 'object' ? j : {}))
      .catch(() => ({}))
      .then((j) => (indexData = j));
  }
  return indexP;
}

const lookup = (zh) => (indexData && Object.hasOwn(indexData, zh) && Array.isArray(indexData[zh]) ? indexData[zh] : null);

function evict() {
  let loaded = 0;
  for (const v of packs.values()) if (v.buf) loaded++;
  for (const [k, v] of packs) {
    if (loaded <= MAX_PACKS) break;
    if (v.buf) { packs.delete(k); loaded--; }
  }
}

function getPack(n) {
  let ent = packs.get(n);
  if (ent) { packs.delete(n); packs.set(n, ent); return ent.p; } // touch
  ent = { p: null, buf: null };
  ent.p = fetch(`audio/pack-${n}.bin`)
    .then((r) => { if (!r.ok) throw new Error('pack'); return r.arrayBuffer(); })
    .then((b) => { ent.buf = b; evict(); return b; })
    .catch((e) => { if (packs.get(n) === ent) packs.delete(n); throw e; });
  packs.set(n, ent);
  return ent.p;
}

export function loadedPacks() { return [...packs].filter(([, v]) => v.buf).map(([k]) => k); }

const capTts = () => globalThis.window?.Capacitor?.Plugins?.TextToSpeech || null;

// Asked once: does the native engine really have a Chinese voice?
function capOk() {
  const tts = capTts();
  if (!tts) return Promise.resolve(false);
  if (!capP) {
    capP = (async () => {
      try { const r = await tts.isLanguageSupported({ lang: 'zh-CN' }); return !!(r && (r.supported ?? r)); } catch { return false; }
    })();
  }
  return capP;
}

const hasVoice = () => { try { return !!globalThis.speechSynthesis?.getVoices().some((v) => /^zh/i.test(v.lang)); } catch { return false; } };

function hookVoices() {
  const ss = globalThis.speechSynthesis;
  if (voiceHooked || !ss?.addEventListener) return;
  voiceHooked = true;
  ss.addEventListener('voiceschanged', () => {
    voiceOk = hasVoice();
    if (voiceOk) for (const f of [...voiceListeners]) f();
  });
}

// Voices may load late: cb is called when a Chinese voice appears. Returns an unsubscribe function.
export function onVoices(cb) {
  hookVoices();
  voiceListeners.add(cb);
  return () => voiceListeners.delete(cb);
}

async function hasZhVoice() {
  if (voiceOk) return true;
  const ss = globalThis.speechSynthesis;
  if (!ss || typeof SpeechSynthesisUtterance === 'undefined') return false;
  hookVoices();
  if (hasVoice()) return (voiceOk = true);
  await new Promise((res) => {
    const done = () => { ss.removeEventListener?.('voiceschanged', done); res(); };
    ss.addEventListener?.('voiceschanged', done);
    setTimeout(done, 600);
  });
  voiceOk = hasVoice();
  return voiceOk;
}

export async function canSay(zh) {
  if (!zh) return false;
  await loadIndex();
  const ent = lookup(zh);
  if (ent) { getPack(ent[0]).catch(() => {}); return true; } // warm the pack so the first tap can play at once
  if (await capOk()) return true;
  return hasZhVoice();
}

function release() {
  if (curUrl) { URL.revokeObjectURL(curUrl); curUrl = null; }
}

function getEl() {
  if (!el) { el = new Audio(); el.addEventListener?.('ended', release); }
  return el;
}

// Inside the tap: a tiny silent clip makes the shared element allowed to play later.
function unlock() {
  try {
    const a = getEl();
    a.src = SILENT;
    const r = a.play();
    if (r && r.catch) r.catch(() => {});
  } catch { /* ignore */ }
}

function playClip(buf, [, offset, length]) {
  const a = getEl();
  try { a.pause(); } catch { /* ignore */ }
  release();
  curUrl = URL.createObjectURL(new Blob([buf.slice(offset, offset + length)], { type: 'audio/mpeg' }));
  a.src = curUrl;
  return a.play(); // synchronous with the caller
}

export function stop() {
  seq++;
  if (el) { try { el.pause(); } catch { /* ignore */ } }
  release();
  try { globalThis.speechSynthesis?.cancel(); } catch { /* ignore */ }
}

async function speakDevice(zh) {
  const tts = capTts();
  if (tts && (await capOk())) {
    try { await tts.speak({ text: zh, lang: 'zh-CN', rate: 0.9 }); return; } catch { /* fall through */ }
  }
  if (await hasZhVoice()) {
    const u = new SpeechSynthesisUtterance(zh);
    u.lang = 'zh-CN';
    u.rate = 0.9;
    const v = speechSynthesis.getVoices().find((x) => /^zh/i.test(x.lang));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
    return;
  }
  throw new Error('no-audio');
}

function go(zh, tok, unlocked) {
  const ent = lookup(zh);
  if (!indexData) {
    if (!unlocked) unlock();
    return loadIndex().then(() => (tok === seq ? go(zh, tok, true) : undefined));
  }
  if (ent) {
    const have = packs.get(ent[0]);
    if (have?.buf) {
      packs.delete(ent[0]); packs.set(ent[0], have); // touch
      let pr;
      try { pr = playClip(have.buf, ent); } catch (e) { pr = Promise.reject(e); }
      return Promise.resolve(pr).catch(() => (tok === seq ? speakDevice(zh) : undefined));
    }
    if (!unlocked) unlock();
    return getPack(ent[0])
      .then((buf) => (tok === seq ? playClip(buf, ent) : undefined))
      .catch(() => (tok === seq ? speakDevice(zh) : undefined));
  }
  return speakDevice(zh);
}

export function say(zh) {
  stop();
  const tok = seq;
  return go(zh, tok, false);
}
