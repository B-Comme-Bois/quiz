// Ancien « service worker » de l'adresse /quiz/ : il se supprime lui-même et vide son cache,
// pour que l'app installée sur les téléphones ne serve plus l'ancienne version.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const cle of await caches.keys()) await caches.delete(cle);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({type: "window"})) client.navigate("https://b-comme-bois.github.io/academie/");
  })());
});
