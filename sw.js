// Після будь-якої зміни файлів збільште номер версії, інакше телефон показуватиме стару копію.
const V = 'prapory-4';
const FILES = [
 "./",
 "data.js",
 "data-us.js",
 "i18n.js",
 "map-us.json",
 "flags-us.webp",
 "map.json",
 "manifest.webmanifest",
 "icon-180.png",
 "icon-192.png",
 "icon-512.png",
 "flags-africa.webp",
 "flags-america.webp",
 "flags-asia.webp",
 "flags-europe.webp",
 "flags-oceania.webp",
 "fonts/unbounded-latin-ext-600-normal.woff2",
 "fonts/golos-text-cyrillic-400-normal.woff2",
 "fonts/golos-text-cyrillic-500-normal.woff2",
 "fonts/golos-text-cyrillic-600-normal.woff2",
 "fonts/golos-text-latin-400-normal.woff2",
 "fonts/golos-text-latin-500-normal.woff2",
 "fonts/golos-text-latin-600-normal.woff2",
 "fonts/unbounded-cyrillic-600-normal.woff2",
 "fonts/unbounded-latin-600-normal.woff2"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('prapory-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(V).then(c => c.match(key, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
