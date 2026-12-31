// Rosco viajero sin internet: guarda todo el juego la primera vez. (Generado: V cambia sola cuando cambia algo de piel/)
const V = '861dcc5c68', C = 'rosco-' + V;
const BASE = ["/", "/pf-lang.js", "/pf-lang-dict.js", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png", "/categorias.js", "/categorias-en.js", "https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js", "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js"];
const PIEL = ["arte.js", "emoji.ttf", "fonts/LICENSE-fredoka.txt", "fonts/LICENSE-luckiest-guy.txt", "fonts/fredoka-500.woff2", "fonts/fredoka-600.woff2", "fonts/fredoka-700.woff2", "fonts/luckiest-guy.woff2", "img/cielo_l.webp", "img/cielo_p.webp", "img/granjero.webp", "img/huesito.webp", "img/lobo.webp", "img/mama.webp", "img/medio.webp", "img/micro.webp", "img/micro_pr.webp", "img/nena.webp", "img/nene.webp", "img/oveja.webp", "img/papa.webp", "img/princesa.webp", "img/ros1_en.webp", "img/ros1_es.webp", "img/ros2_en.webp", "img/ros2_es.webp", "img/rueda.webp", "img/ruta.webp", "music/ruta.mp3", "piel.css", "piel.js", "sfx/acierto.mp3", "sfx/aplauso.mp3", "sfx/bocina.mp3", "sfx/come.mp3", "sfx/confeti.mp3", "sfx/error.mp3", "sfx/escucha.mp3", "sfx/gana.mp3", "sfx/moneda.mp3", "sfx/ruleta.mp3", "sfx/sale.mp3", "sfx/sube.mp3", "sfx/tecla.mp3", "sfx/tic.mp3", "sfx/tiempo.mp3", "sfx/turno.mp3", "voz.js", "e/1f30e.webp", "e/1f33b.webp", "e/1f353.webp", "e/1f355.webp", "e/1f3a8.webp", "e/1f3b2.webp", "e/1f3b8.webp", "e/1f3c6.webp", "e/1f3d9.webp", "e/1f3e0.webp", "e/1f419.webp", "e/1f41d.webp", "e/1f427.webp", "e/1f428.webp", "e/1f42f.webp", "e/1f430.webp", "e/1f431.webp", "e/1f435.webp", "e/1f436.webp", "e/1f438.webp", "e/1f43b.webp", "e/1f43c.webp", "e/1f43e.webp", "e/1f455.webp", "e/1f469-200d-1f692.webp", "e/1f642.webp", "e/1f64b.webp", "e/1f697.webp", "e/1f947.webp", "e/1f948.webp", "e/1f949.webp", "e/1f955.webp", "e/1f981.webp", "e/1f984.webp", "e/1f98a.webp", "e/1f996.webp", "e/1f9b5.webp", "e/1f9f8.webp", "e/26bd.webp", "e/2b50.webp", "voz/en-animales.mp3", "voz/en-base.mp3", "voz/en-casa.mp3", "voz/en-colores.mp3", "voz/en-comidas.mp3", "voz/en-cuerpo.mp3", "voz/en-frutas.mp3", "voz/en-juguetes.mp3", "voz/en-ropa.mp3", "voz/es-animales.mp3", "voz/es-base.mp3", "voz/es-casa.mp3", "voz/es-colores.mp3", "voz/es-comidas.mp3", "voz/es-cuerpo.mp3", "voz/es-frutas.mp3", "voz/es-juguetes.mp3", "voz/es-ropa.mp3"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil((async () => {
  const c = await caches.open(C), una = (u) => c.add(new Request(u, { cache: u[0] === '/' ? 'reload' : 'default' })).catch(() => {});
  await Promise.all(BASE.map(una));
  // de a tandas, para no trabar la conexión mientras se juega
  for (let i = 0; i < PIEL.length; i += 8) await Promise.all(PIEL.slice(i, i + 8).map((u) => una('/piel/' + u)));
})()); });
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== C) await caches.delete(k);
  await self.clients.claim();
})()));
const save = (key, r) => { if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(C).then((c) => c.put(key, cp)); } return r; };
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== location.origin) {
    if (!/cdn\.jsdelivr\.net/.test(u.host)) return;
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => save(req, r)))); return;
  }
  // dibujos, voces y música: primero lo guardado (no cambian dentro de una versión)
  if (/^\/piel\/.*\.(webp|png|mp3|ttf|woff2)$/.test(u.pathname)) { e.respondWith(caches.open(C).then((c) => c.match(u.pathname)).then((hit) => hit || fetch(req).then((r) => save(u.pathname, r)))); return; }
  const key = req.mode === 'navigate' ? '/' : req;
  e.respondWith(fetch(req).then((r) => save(key, r)).catch(async () => (await caches.match(key, { ignoreSearch: true })) || Response.error()));
});
