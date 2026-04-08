const CACHE_NAME = "event-app-cache-v1";
const urlsToCache = [
  "/",
  "https://test-file-bgn3wsal3nyhtpcbgptd2s.streamlit.app/"
];

// Install
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

// Fetch (serve cache first)
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});