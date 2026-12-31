// Offline shell for Sổ tay tiếng Trung. Plain classic worker, no imports, relative URLs only,
// so it works from /so_tay/ on the local server and from any sub-folder of a static HTTPS host.
// (Inside Capacitor the app never registers it.)
// The next line is rewritten by so_tay/tools/make-precache.mjs: every release is a different worker.
const VERSION = 'b6e377a3feae';
const PREFIX = 'sotay-';
const NAME = PREFIX + VERSION;
const SCOPE = self.registration.scope; // always ends with "/"
const MARKER = new URL('__complete__', SCOPE).href; // written last: the cache holds everything
const MANIFEST = new URL('__manifest__', SCOPE).href; // the precache.json this cache was filled from
const BATCH = 6;

const isMine = (k) => k.startsWith(PREFIX);

// Fresh Response without the "redirected" flag (a redirected response cannot answer a navigation).
async function clean(r) {
  if (!r.redirected) return r;
  return new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: r.headers });
}

// path -> hash of a complete older cache, or null.
async function oldHashes(key) {
  try {
    const c = await caches.open(key);
    if (!(await c.match(MARKER))) return null;
    const m = await c.match(MANIFEST);
    const j = m && (await m.json());
    return new Map((j.files || []).map((f) => [f.path, f.hash]));
  } catch { return null; }
}

// Never trust the HTTP cache: 'reload' makes every download come from the network. Three tries per file.
async function download(url, path) {
  for (let tries = 1; ; tries++) {
    try {
      const r = await fetch(new Request(url, { cache: 'reload' }));
      if (!r.ok) throw new Error(path + ' ' + r.status);
      return await clean(r);
    } catch (e) {
      if (tries === 3) throw e;
      await new Promise((ok) => setTimeout(ok, 1000 * tries));
    }
  }
}

async function fill(manifest) {
  const cache = await caches.open(NAME);
  const olds = [];
  for (const k of await caches.keys()) {
    if (isMine(k) && k !== NAME) { const hs = await oldHashes(k); if (hs) olds.push({ key: k, hs }); }
  }
  const files = manifest.files;
  for (let i = 0; i < files.length; i += BATCH) {
    await Promise.all(files.slice(i, i + BATCH).map(async ({ path, hash }) => {
      const url = new URL(path, SCOPE);
      if (await cache.match(url)) return; // left by an earlier, interrupted install of this same release
      for (const o of olds) {
        if (o.hs.get(path) !== hash) continue;
        const hit = await (await caches.open(o.key)).match(url);
        if (hit) { await cache.put(url, hit); return; }
      }
      await cache.put(url, await download(url, path));
    }));
  }
  await cache.put(MANIFEST, new Response(JSON.stringify(manifest), { headers: { 'content-type': 'application/json' } }));
  await cache.put(MARKER, new Response('1')); // last
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const res = await fetch(new URL('precache.json', SCOPE), { cache: 'no-store' });
    if (!res.ok) throw new Error('precache.json ' + res.status);
    const manifest = await res.json();
    // The server serves a different release than this worker: a stale deploy, try again later.
    if (manifest.version !== VERSION) throw new Error('version mismatch ' + manifest.version + ' vs ' + VERSION);
    if (await caches.has(NAME) && (await (await caches.open(NAME)).match(MARKER))) return;
    // On failure the partial cache stays, so the next try continues; without MARKER it never counts as ready.
    await fill(manifest);
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) if (isMine(k) && k !== NAME) await caches.delete(k);
    await self.clients.claim();
  })());
});

// A page may ask a waiting worker to take over now.
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(SCOPE)) return;
  event.respondWith((async () => {
    const cache = await caches.open(NAME);
    // precache.json is never cached as a file; offline, answer with the manifest this cache was filled from
    // (the app reads its version from it).
    if (url.href === new URL('precache.json', SCOPE).href) {
      try { return await fetch(req); } catch { return (await cache.match(MANIFEST)) || Response.error(); }
    }
    if (req.mode === 'navigate') {
      return (await cache.match(new URL('index.html', SCOPE))) || fetch(req);
    }
    // ignoreSearch: the app may add ?v=... to URLs; never add cache-busting at runtime.
    return (await cache.match(req, { ignoreSearch: true })) || fetch(req);
  })());
});
