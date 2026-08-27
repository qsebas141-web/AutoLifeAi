/*
  service-worker.js
  ------------------
  Permite mostrar notificaciones "del sistema" (aparecen en la barra
  de notificaciones de Android) en vez de una simple alerta dentro
  de la pestaña. Esto funciona mientras Chrome/el navegador siga
  vivo en segundo plano (aunque no esté en primer plano).

  Límite real: si Android mata por completo el proceso del navegador
  (fuerza el cierre, o pasa mucho tiempo sin uso y el sistema libera
  memoria), este código no puede despertar solo para avisar — eso
  requeriría un servidor push real.
*/

const CACHE_NAME = "autolife-cache-v1";
const ARCHIVOS = ["./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ARCHIVOS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Permite que la página funcione offline sirviendo desde caché
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});

// La página principal manda un mensaje aquí cuando quiere
// que se muestre una notificación del sistema.
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "MOSTRAR_NOTIFICACION") {
    const { titulo, cuerpo } = event.data;
    self.registration.showNotification(titulo, {
      body: cuerpo,
      icon: "icon-192.png",
      badge: "icon-192.png",
      vibrate: [200, 100, 200],
      tag: "autolife-recordatorio-" + Date.now(),
    });
  }
});

// Al tocar la notificación, abre/enfoca la app
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow("./index.html");
    })
  );
});
