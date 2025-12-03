const CACHE_NAME = 'tutorial-app-cache-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/css/index.css',
  '/css/register.css',
  '/css/login.css',
  '/js/auth.js',
  '/js/app.js'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request).catch(()=> caches.match('/index.html')))
  );
});
