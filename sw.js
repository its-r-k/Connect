/* Keeps a copy of the app on the device so it opens with no internet. */
var CACHE = "offline-messenger-1file-v4";
var FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  var key = req.mode === "navigate" ? "index.html" : req;
  e.respondWith(caches.open(CACHE).then(function (cache) {
    return cache.match(key, { ignoreSearch: true }).then(function (hit) {
      // Serve the saved copy at once; refresh it in the background when online.
      var update = fetch(req).then(function (res) {
        if (res && res.ok && req.mode !== "navigate") cache.put(req, res.clone());
        if (res && res.ok && req.mode === "navigate") cache.put("index.html", res.clone());
        return res;
      }).catch(function () { return null; });
      return hit || update.then(function (res) { return res || new Response("Offline", { status: 503 }); });
    });
  }));
});
