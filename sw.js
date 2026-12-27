// Keeps a copy of the game on the device, so the installed app also opens offline.
const CACHE = "typer-hunter-1";
const FILES = [
  "./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png",
  "background.css",
  "font.css",
  "style.css",
  "mobile.css",
  "db.js",
  "assets.js",
  "words.js",
  "sounds.js",
  "mobile.js",
  "game.js",
  "script.js",
  "music.js",
  "game-music.js",
  "player.js",
  "loader.js",
  "pwa.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((name) => name !== CACHE).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

// Newest files first, so your changes show up; the saved copy is only for offline.
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== location.origin) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE).then((cache) => cache.put(request, copy)));
        }
        return response;
      })
      .catch(async () => (await caches.match(request, { ignoreSearch: true })) ?? Response.error()),
  );
});
