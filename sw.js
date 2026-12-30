/* Apka otwiera się od razu z pamięci (także offline), a nowa wersja pobiera się w tle
   i pokazuje przy następnym otwarciu. */
const PREFIX = 'dart-', CACHE = PREFIX + '3';
const FILES = ['./', 'caller/en.json', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-180.png'];
const FONTS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(n => n.startsWith(PREFIX) && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, o = new URL(r.url).origin;
  if (r.method !== 'GET' || (o !== location.origin && !FONTS.includes(o))) return;
  const key = r.mode === 'navigate' ? './' : r;
  const fresh = caches.open(CACHE).then(async c => {
    const res = await fetch(r.mode === 'navigate' ? new Request('./', { cache: 'no-cache' }) : r);
    const old = key === './' && res.ok ? await c.match(key) : null, was = old && await old.text();
    if (res.ok || res.type === 'opaque') await c.put(key, res.clone());
    if (was && was !== await res.clone().text()) for (const w of await self.clients.matchAll()) w.postMessage('nowa');
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(hit => hit || fresh));
});
