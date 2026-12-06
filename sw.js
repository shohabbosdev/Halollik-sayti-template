const CACHE_NAME = 'halollik-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/404.html',
  '/manifest.webmanifest',
  '/css/style.css',
  '/js/theme.js',
  '/js/app.js',
  '/js/utils/dom.js',
  '/js/data/stories-data.js',
  '/js/data/found-game-data.js',
  '/js/data/quiz-data.js',
  '/js/modules/theme-toggle.js',
  '/js/modules/navigation.js',
  '/js/modules/quiz.js',
  '/js/modules/story.js',
  '/js/modules/found-game.js',
  '/js/modules/print.js',
  '/assets/favicon.svg',
  '/assets/qahramonlar.webp',
  '/assets/qahramonlar.jpg',
  '/assets/xazina-muhokama.webp',
  '/assets/xazina-muhokama.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
