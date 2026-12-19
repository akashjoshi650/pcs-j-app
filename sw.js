// Service worker: caches the whole guide so it works offline.
const CACHE = "pcsj-stations-c2d2e44bd5";
const FILES = [
  "./",
  "app.js",
  "chapters/ca-economy.html",
  "chapters/ca-law.html",
  "chapters/ca-people.html",
  "chapters/ca-polity.html",
  "chapters/ca-science.html",
  "chapters/ca-up.html",
  "chapters/ca-world.html",
  "chapters/ev-basics.html",
  "chapters/ev-burden.html",
  "chapters/ev-confessions.html",
  "chapters/ev-proof.html",
  "chapters/ev-relevancy.html",
  "chapters/ev-statements.html",
  "chapters/ev-witnesses.html",
  "chapters/mock-test.html",
  "chapters/paper-civil.html",
  "chapters/paper-constitution.html",
  "chapters/paper-penal.html",
  "chapters/pyq-2012.html",
  "chapters/pyq-2013.html",
  "chapters/pyq-2015.html",
  "chapters/pyq-2016.html",
  "chapters/pyq-2018.html",
  "chapters/pyq-2022.html",
  "chapters/start-here.html",
  "chapters/syllabus.html",
  "code.css",
  "demos.js",
  "fonts/figtree.woff2",
  "fonts/jbmono-400.woff2",
  "fonts/jbmono-600.woff2",
  "icons/apple-touch-icon.png",
  "icons/favicon-64.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "index.html",
  "manifest.json",
  "manifest.webmanifest",
  "pwa.js",
  "search.json",
  "style.css"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  // Pages: try the network first (to pick up updates), fall back to the cached app shell.
  if (req.mode === "navigate") {
    event.respondWith(fetch(req).catch(() => caches.match("./", { ignoreSearch: true })));
    return;
  }

  // Everything else: cache first, then network (and remember it).
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(
      (hit) => hit || fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
    )
  );
});
