// Fotokit: çevrimdışı çalışma.
// Sayfanın kendi dosyaları: önce internet, yoksa önbellek (güncellemeler hemen gelsin).
// Dış kütüphaneler ve modeller (sürümü sabit): önce önbellek. Bir kez indirilince internetsiz de çalışır.
const SURUM = 'fotokit-v2';
const TEMEL = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable.png', 'apple-touch-icon.png',
  'fonts/Caveat-600-latin-ext.woff2', 'fonts/Caveat-600-latin.woff2', 'fonts/FamiljenGrotesk-500-latin-ext.woff2', 'fonts/FamiljenGrotesk-500-latin.woff2', 'fonts/FamiljenGrotesk-700-latin-ext.woff2', 'fonts/FamiljenGrotesk-700-latin.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SURUM).then(c => c.addAll(TEMEL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(a => a !== SURUM).map(a => caches.delete(a))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith('http')) return;
  const ayni = new URL(r.url).origin === location.origin;
  if (ayni) {
    e.respondWith(fetch(r).then(y => {
      if (y.ok) { const k = y.clone(); caches.open(SURUM).then(c => c.put(r, k)); }
      return y;
    }).catch(() => caches.match(r).then(y => y || caches.match('index.html'))));
  } else {
    e.respondWith(caches.match(r).then(v => v || fetch(r).then(y => {
      if (y.ok || y.type === 'opaque') { const k = y.clone(); caches.open(SURUM).then(c => c.put(r, k)); }
      return y;
    })));
  }
});
