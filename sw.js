// Versión web: guarda los archivos de la app para abrirla sin conexión.
// Primero intenta la red (así cada cambio publicado se ve al abrirla) y, si no hay, usa la copia.
// No toca los pedidos al script de Google: esos los maneja la app con su propia cola.
// publicar-web.sh cambia este número en cada publicación: así los teléfonos con la app abierta la recargan solos.
const VERSION = 'pf-web-20261211004732';
const ARCHIVOS = ['./', './index.html', './config.js', './figuras.js', './vendor/qrcode.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/icon-32.png',
  './icons/logo-claro.png', './icons/logo-oscuro.png', './icons/icon-maskable-512.png'];

self.addEventListener('install', e => {
  // cache: 'reload' pide los archivos al sitio, no a la memoria del navegador (que los guarda hasta 10 minutos).
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const u = new URL(req.url);
  // El manual (con sus videos) no se guarda en el teléfono: se abre siempre desde el sitio.
  if (req.method !== 'GET' || u.origin !== self.location.origin || u.pathname.includes('/manual/')) return;
  e.respondWith(
    // 'no-cache': siempre pregunta al sitio si hay algo nuevo (si no cambió, la respuesta es mínima).
    fetch(req, { cache: 'no-cache' })
      .then(res => {
        if (res.ok) { const copia = res.clone(); caches.open(VERSION).then(c => c.put(req, copia)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
