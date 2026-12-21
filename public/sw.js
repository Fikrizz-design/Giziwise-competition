// Service worker GiziWise: syarat agar bisa di-install dari Chrome + cache dasar agar app cepat.
const V = "gw-v5";
const SHELL = ["/", "/logo.png", "/banner.jpg", "/manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return;
  // halaman: jaringan dulu, cache kalau offline
  if (r.mode === "navigate") { e.respondWith(fetch(r).then(x => { const c = x.clone(); caches.open(V).then(h => h.put("/", c)); return x; }).catch(() => caches.match("/"))); return; }
  // aset: cache dulu, perbarui di belakang
  e.respondWith(caches.match(r).then(m => { const n = fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(h => h.put(r, c)); } return x; }).catch(() => m); return m || n; }));
});
