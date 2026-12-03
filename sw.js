/* Service worker Game Edukasi: cache aplikasi + font agar bisa dipakai offline.
   Naikkan nomor VERSI setiap kali index.html diubah. */
var VERSI = "game-edukasi-v1";
var INTI = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSI).then(function (c) { return c.addAll(INTI); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSI; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  var font = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== location.origin && !font) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(function (r) {
      var cp = r.clone(); caches.open(VERSI).then(function (c) { c.put("./index.html", cp); }); return r;
    }).catch(function () { return caches.match("./index.html"); }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) {
    if (hit) return hit;
    return fetch(req).then(function (r) {
      if (r && (r.ok || r.type === "opaque")) { var cp = r.clone(); caches.open(VERSI).then(function (c) { c.put(req, cp); }); }
      return r;
    });
  }));
});
