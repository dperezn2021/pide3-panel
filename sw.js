// Service worker público: NO guarda nada en caché (ni siquiera la página cifrada).
// Solo existe para que el panel se pueda instalar en la pantalla de inicio.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => { e.respondWith(fetch(e.request)); });
