const CACHE_NAME = "sabiduria-eterna-v20";
const BASE = self.registration.scope;
const APP_FILES = [
  BASE,
  BASE + "index.html",
  BASE + "style.css",
  BASE + "style.css?v=portada-movil-amplia-15",
  BASE + "script.js",
  BASE + "script.js?v=portada-movil-amplia-15",
  BASE + "portada.jpg",
  BASE + "favicon.svg",
  BASE + "icon-192.png",
  BASE + "icon-512.png",
  BASE + "manifest.webmanifest"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith("sabiduria-eterna-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(BASE + "index.html", copy));
          }
          return response;
        })
        .catch(async () => (await caches.match(BASE + "index.html")) || Response.error())
    );
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => (await caches.match(request)) || Response.error())
  );
});