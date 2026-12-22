const CACHE_NAME = 'miv-mortality-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Network-first passthrough so Dropbox API v2 sync always stays live
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});