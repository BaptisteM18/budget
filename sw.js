// Garde une copie de l'appli pour qu'elle s'ouvre même hors connexion.
// Les données ne passent jamais par ici : elles restent dans le stockage de l'appareil.
const CACHE = 'mes-depenses-v8';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Réseau d'abord (pour recevoir les mises à jour), copie locale si pas de connexion.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const same = new URL(req.url).origin === location.origin;
  // Pour nos propres fichiers, on redemande toujours au serveur (pas de vieille copie du navigateur).
  e.respondWith(
    fetch(same ? new Request(req, { cache: 'no-cache' }) : req).then(res => {
      if (res.ok && same) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req).then(m => m || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
