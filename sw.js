// Dompet Harian: offline support.
// The page opens from the cache right away. A fresh copy is fetched in the background;
// when it differs, the cache is updated and open pages are told, so they can switch
// to it quietly behind the splash screen.
const CACHE = 'dompet-v61';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => tell()));
});
const tell = () => self.clients.matchAll({ type: 'window' }).then(cs => cs.forEach(c => c.postMessage({ type: 'updated' })));
// fetch the page again in the background; if it changed, store it and tell open pages
let checking = null;
const refresh = () => checking || (checking = (async () => {
  try {
    const r = await fetch('./index.html', { cache: 'no-store' });
    if (!r.ok) return;
    const fresh = await r.clone().text();
    const c = await caches.open(CACHE);
    const old = await c.match('./index.html');
    const oldText = old ? await old.text() : '';
    if (fresh !== oldText) {
      await c.put('./index.html', r);
      if (oldText) await tell();
    }
  } catch (e) {} finally { checking = null; }
})());
self.addEventListener('message', e => { if (e.data === 'check') e.waitUntil(refresh()); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isPage = req.mode === 'navigate' || (url.origin === location.origin && url.pathname.endsWith('.html'));
  if (isPage) {
    // cache first so the app opens at once; refresh in the background
    e.respondWith(caches.match('./index.html').then(hit => {
      e.waitUntil(refresh());
      return hit || fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('./index.html', c)); return r; });
    }));
    return;
  }
  // fonts, icons and startup images: cache first
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$|cdn\.jsdelivr\.net$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
      return r;
    })));
  }
});
