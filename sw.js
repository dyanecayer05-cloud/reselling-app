// Reselling App service worker v2 — network-first for the app itself so
// updates land on next open; cache is only an offline fallback.
const CACHE = "reselling-v3";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icons/icon-192.png", "./icons/icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(ASSETS.map(a => c.add(a).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // let cross-origin go straight to network

  const isApp = e.request.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/sw.js");

  if (isApp) {
    // Network-first: always try fresh index.html; fall back to cache offline.
    e.respondWith(
      fetch(e.request, { cache: "no-store" })
        .then(r => {
          if (!r.ok) return r;
          const cp = r.clone();
          caches.open(CACHE).then(c => c.put("./index.html", cp)).catch(() => {});
          return r;
        })
        .catch(() => caches.match("./index.html").then(hit => hit || caches.match("./")))
    );
    return;
  }

  // Static assets (icons, manifest): cache-first, refresh in background.
  e.respondWith(
    caches.match(e.request).then(hit => {
      const net = fetch(e.request).then(r => {
        const cp = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, cp)).catch(() => {});
        return r;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
