const CACHE_NAME = 'stardew-v1';
// The files we want to save offline
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './app.js'
];

// 1. Install Event - Saves files to phone memory
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});

// 2. Fetch Event - Serves files from memory when offline
self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
});
