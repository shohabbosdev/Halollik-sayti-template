const CACHE_NAME = 'halollik-v14';
const ASSETS = [
  '/',
  '/manifest.webmanifest',
  '/css/style.css',
  '/js/theme.js',
  '/js/app.js',
  '/js/utils/dom.js',
  '/js/utils/transliterate.js',
  '/js/utils/cards.js',
  '/js/utils/order.js',
  '/js/data/stories-data.js',
  '/js/data/found-game-data.js',
  '/js/data/quiz-data.js',
  '/js/modules/theme-toggle.js',
  '/js/modules/navigation.js',
  '/js/modules/quiz.js',
  '/js/modules/story.js',
  '/js/modules/found-game.js',
  '/js/modules/print.js',
  '/js/modules/alphabet.js',
  '/js/modules/settings.js',
  '/js/modules/winter.js',
  '/js/modules/analytics.js',
  '/js/error-page.js',
  '/assets/favicon.svg',
  '/assets/fonts/manrope-latin.woff2',
  '/assets/fonts/manrope-latin-ext.woff2',
  '/assets/fonts/manrope-cyrillic.woff2',
  '/assets/fonts/manrope-cyrillic-ext.woff2',
  '/assets/fonts/dm-sans-latin.woff2',
  '/assets/fonts/dm-sans-latin-ext.woff2',
  '/assets/icon-192.png',
  '/assets/qahramonlar.webp',
  '/assets/xazina-muhokama.webp'
];

self.addEventListener('install', (event) => {
  // `reload` — eski HTTP keşdagi nusxalar yangi keşga tuşib qolmasligi uçun.
  const requests = ASSETS.map((url) => new Request(url, { cache: 'reload' }));
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(requests))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

async function saveToCache(request, response) {
  if (response.status !== 200 || response.redirected) return;
  const cache = await caches.open(CACHE_NAME);
  await cache.put(request, response);
}

// Rasmlar: avval keş, bölmasa tarmoq.
async function cacheFirst(event) {
  const cached = await caches.match(event.request);
  if (cached) return cached;
  const response = await fetch(event.request);
  event.waitUntil(saveToCache(event.request, response.clone()));
  return response;
}

// HTML, CSS va JS: avval tarmoq (doim yangi versiya), oflaynda keş.
async function networkFirst(event) {
  const { request } = event;
  try {
    const response = await fetch(request, { cache: 'no-cache' });
    event.waitUntil(saveToCache(request, response.clone()));
    return response;
  } catch (error) {
    const cached = await caches.match(request)
      ?? (request.mode === 'navigate' ? await caches.match('/') : undefined);
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  // Hisoblagiç skripti keşlanmaydi.
  if (url.origin !== self.location.origin || url.pathname.startsWith('/_vercel/')) return;

  event.respondWith(url.pathname.startsWith('/assets/') ? cacheFirst(event) : networkFirst(event));
});
