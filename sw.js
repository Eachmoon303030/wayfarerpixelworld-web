// © 2026 Eachmoon Barman (EB). All rights reserved.
// Keeps Wayfarer Pixel World playable offline.
const GAME = 'wayfarerpixelworld-web', CACHE = GAME + '@0.15.2-d011aa8', FILES = ["./","apple-touch-icon.png","author_photo.jpg","game.dat","icon-192.png","icon-512.png","icon-maskable-512.png","index.html","land-far-winter.bin","land-full-map.bin","loading.js","manifest.webmanifest","vendor/three.LICENSE.txt","vendor/three.min.js"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => (n.startsWith(GAME + '@')) && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const q = e.request; if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(q, { ignoreSearch: true }).then(hit => hit || fetch(q).then(r => { if (r.status === 200) c.put(q, r.clone()).catch(() => {}); return r; })))); });
