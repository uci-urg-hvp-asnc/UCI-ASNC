// Service Worker ligero para habilitar instalación PWA de UCI ASNC
const CACHE_NAME = 'uci-asnc-shell-v1';
const CORE_ASSETS = ['./', './index.html', './manifest.json', './Logo-ASNC.png', './mapa-uci.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
