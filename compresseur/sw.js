// StatutPro : fonctionne hors ligne une fois installé (rien n'est envoyé sur internet)
const V = 'statutpro-v7';
const FICHIERS = ['./', './index.html', './mediabunny.min.mjs', './manifest.webmanifest', './icone-192.png', './icone-512.png', './noble.min.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== V).map(n => caches.delete(n))))); self.clients.claim(); });
// réseau d'abord (pour toujours avoir la dernière version), cache si hors ligne
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
