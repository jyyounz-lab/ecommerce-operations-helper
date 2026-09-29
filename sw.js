const CACHE = "ecommerce-helper-v2.1.0";
const ASSETS = ["./", "./index.html", "./styles.css?v=2.1.0", "./app.js?v=2.1.0", "./calculators.js?v=2.1.0", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener("activate", event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("ecommerce-helper-v") && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener("fetch", event => {
 const url = new URL(event.request.url);
 if (event.request.method !== "GET" || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
 event.respondWith((async () => {
  const cache = await caches.open(CACHE);
  if (event.request.mode === "navigate") {
   try { return await fetch(event.request); }
   catch { return await cache.match("./index.html") || Response.error(); }
  }
  const cached = await cache.match(event.request);
  if (cached) return cached;
  try { return await fetch(event.request); }
  catch { return Response.error(); }
 })());
});
