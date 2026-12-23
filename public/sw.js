// syarat PWA: bisa di-install + cache aset
const V = "gw-v7";
const SHELL = ["/logo.png", "/manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/") || u.pathname.startsWith("/_next/data") || u.searchParams.has("_rsc")) return;
  if (r.mode === "navigate") { e.respondWith(fetch(r).catch(() => caches.match("/app") || caches.match(r))); return; }
  e.respondWith(caches.match(r).then(m => { const n = fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(h => h.put(r, c)); } return x; }).catch(() => m); return m || n; }));
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => { const c = l.find(x => x.url.includes("/app")); return c ? c.focus() : clients.openWindow("/app"); }));
});
