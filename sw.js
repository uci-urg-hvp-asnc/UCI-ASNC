const CACHE_NAME = 'uci-asnc-shell-v4';
const ASSETS = ['./', './index.html', './manifest.json', './Logo-ASNC.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (e.request.url.includes('docs.google.com') || e.request.url.includes('googletagmanager.com') || e.request.url.includes('google-analytics.com')) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
