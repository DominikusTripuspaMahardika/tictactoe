const CACHE_NAME = "tictactoe-v1";
const urlsToCache = [
    "./",
    "./CODE_OF_CONDUCT.md",
    "./index.html",
    "./LICENSE.md",
    "./manifest.json",
    "./README.md",
    "./service-worker.js",
    "./icons/logo.png",
    "./icons/icon-192.png",
    "./icons/icon-512.png"
];

// Install
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
    );
});

// Activate
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys.filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            )
        )
    );
});

// Fetch (Cache First Strategy)
self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});