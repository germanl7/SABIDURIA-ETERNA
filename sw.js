importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");

const CACHE_NAME = "sabiduria-eterna-v62";
const BASE = self.registration.scope;
const APP_FILES = [
  BASE,
  BASE + "index.html",
  BASE + "style.css",
  BASE + "style.css?v=colores-originales-1",
  BASE + "style.css?v=dorado-original-restaurado-1",
  BASE + "script.js",
  BASE + "script.js?v=panel-texto-corto-1",
  BASE + "script.js?v=onesignal-registro-real-4",
  BASE + "Sabidur%C3%ADa%20Eterna_%20Luz%20y%20Reflexi%C3%B3n.png",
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
  const audioExternoPermitido = url.hostname === "incompetech.com" && url.pathname.includes("/music/royalty-free/mp3-royaltyfree/");
  if (url.origin !== self.location.origin && !audioExternoPermitido) return;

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
        // Las pistas externas se guardan al reproducirse por primera vez en línea.
        // Las respuestas parciales (206) no se guardan porque Cache API no las admite.
        if (response.ok && (response.status === 200 || response.type === "opaque")) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      })
      .catch(async () => (await caches.match(request)) || Response.error())
  );
});