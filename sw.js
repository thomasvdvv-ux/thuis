// Bewaart alleen dit kleine omhulsel, zodat de app altijd opent. De gegevens zelf onthoudt de Thuis-app.
const NAAM = 'thuis-omhulsel-v1';
const BESTANDEN = ['./', './index.html', './manifest.webmanifest', './icoon-192.png', './icoon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(NAAM).then(c => c.addAll(BESTANDEN))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== NAAM).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;            // de app zelf (Google) gaat altijd rechtstreeks
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(NAAM).then(c => c.put(e.request, k)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
