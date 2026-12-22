/* English Gym service worker: the app works offline.
   The page itself is fetched fresh when online (so updates arrive), and the saved copy is used offline.
   Fonts and icons come from the cache first. */
const VERSION = "20261222-2139";
const CACHE = "english-gym-" + VERSION;
const SHELL = ["./", "index.html", "manifest.webmanifest", "fonts/fonts.css?v=" + VERSION,
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "fonts/archivo-500-latin-ext.woff2","fonts/archivo-500-latin.woff2","fonts/atkinson-hyperlegible-400-italic-latin-ext.woff2","fonts/atkinson-hyperlegible-400-italic-latin.woff2","fonts/atkinson-hyperlegible-400-latin-ext.woff2","fonts/atkinson-hyperlegible-400-latin.woff2","fonts/atkinson-hyperlegible-700-latin-ext.woff2","fonts/atkinson-hyperlegible-700-latin.woff2","fonts/jetbrains-mono-500-latin-ext.woff2","fonts/jetbrains-mono-500-latin.woff2","fonts/noto-naskh-arabic-500-arabic.woff2","fonts/noto-naskh-arabic-500-latin-ext.woff2","fonts/noto-naskh-arabic-500-latin.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("english-gym-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate" || req.destination === "document") {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put("index.html", copy)); } return r; })
      .catch(() => caches.match("index.html").then(r => r || caches.match("./"))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  })));
});
