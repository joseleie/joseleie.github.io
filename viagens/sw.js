// Recibe lo que se comparte desde la Galería: lo guarda en el móvil y abre la página de crear vídeos (ver lotes.js).
// Además guarda la página de crear vídeos, para abrirla al instante aunque el servidor gratuito esté dormido (tarda hasta 1 minuto).
const BASE = new URL('.', self.location).pathname.slice(0, -1);      // '' en la raíz; '/viagens' en GitHub Pages
const CAJA = 'app', PAGINA = BASE + '/static/lotes.html', ESPERA = 2500;
const ARCHIVOS = [PAGINA, ...['lotes.js', 'lotes-sugerencias.js', 'lotes-stats.js', 'lotes-creadores.js', 'lotes-fondo.js', 'lotes-guiones.js', 'guiones.json', 'hashtags.js', 'animar.js', 'mapas/vietnam.mp4', 'mapas/vietnam-sitios-pt.mp4', 'mapas/vietnam-sitios-es.mp4', 'formas.json', 'mediabunny.min.js', 'apple-touch-icon.png', 'icon-192.png', 'logo.png'].map(x => BASE + '/static/' + x), BASE + '/manifest.webmanifest'];
// muestras de los efectos, para elegirlos también sin conexión
ARCHIVOS.push(...['cine', 'circulo', 'color', 'cortina', 'destello', 'enfoque', 'fundido', 'giro', 'interferencia', 'persianas', 'telon', 'temblor', 'zoom'].map(x => `${BASE}/static/efectos/entrada-${x}.webp`), ...['arriba', 'cerrar', 'circulo', 'corte', 'deslizar', 'diagonal', 'flash', 'fundido', 'glitch', 'latigazo', 'luz', 'movido', 'negro', 'persianas', 'pixeles', 'puertas', 'puntos', 'reloj', 'sacudida', 'suave', 'subir', 'tiras', 'variado', 'vuelta', 'zoom', 'zoomrapido'].map(x => `${BASE}/static/efectos/separador-${x}.webp`));
// personajes del guía animado
ARCHIVOS.push(...['vietnam', 'tailandia', 'espana', 'portugal', 'italia', 'grecia', 'montenegro', 'costarica', 'mexico', 'dominicana', 'viajero'].flatMap(x => [`${BASE}/static/guia/${x}.png`, `${BASE}/static/guia/${x}-grande.webp`]), `${BASE}/static/guia/bocas.png`);
const SUELTA = self.location.hostname.endsWith('.github.io');      // sin servidor propio: ver tools/pagina_publica.py
const nuestra = r => r && (r.headers.get('X-App') === '1' || (SUELTA && r.ok && !r.redirected));
let dormido = 0;            // hasta cuándo no merece la pena esperar a la red
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CAJA).then(c => Promise.all(ARCHIVOS.map(u => fetch(u, {cache: 'no-cache'}).then(r => r.ok && !r.redirected && nuestra(r) ? c.put(u, r) : null).catch(() => {})))));
});
async function servir(e, ruta) {
  const caja = await caches.open(CAJA), guardada = await caja.match(ruta);
  const red = fetch(e.request).then(r => { if (nuestra(r)) { dormido = 0; if (r.ok && !r.redirected) e.waitUntil(caja.put(ruta, r.clone())); } return r; });
  if (!guardada) return red;
  e.waitUntil(red.catch(() => {}));
  if (Date.now() < dormido) return guardada;
  const r = await Promise.race([red.catch(() => null), new Promise(ok => setTimeout(ok, ESPERA, null))]);
  if (nuestra(r) || (r && r.type === 'opaqueredirect')) return r;      // incluye «inicia sesión»
  dormido = Date.now() + 20000;
  return guardada;
}
const DESPIERTA = `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0F3B3A"><title>Viagens Influencer</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0F3B3A;color:#F7F9F8;font:17px/1.5 system-ui,sans-serif}main{width:min(88vw,380px)}h1{color:#F2B705;font-size:30px;line-height:1.1;margin:0 0 12px}
a{display:block;text-align:center;background:#F2B705;color:#0F3B3A;font-weight:800;text-decoration:none;border-radius:12px;padding:16px;margin-top:22px}</style>
<main><h1>Viagens Influencer</h1><p role="status" id="m">El servidor se está despertando. Suele tardar menos de un minuto y la página se abre sola.</p><a href="${PAGINA}">Crear un vídeo ya</a></main>
<script>const t0=Date.now();(async function mira(){try{const r=await fetch('/ping',{cache:'no-store'});if(r.headers.get('X-App')==='1')return location.reload()}catch(e){}
if(Date.now()-t0>120000)document.getElementById('m').textContent='El servidor tarda más de lo normal. Puedes crear vídeos mientras tanto con el botón de abajo.';setTimeout(mira,3000)})()</script></html>`;
async function portada(e) {
  if (!self.navigator.onLine) return Response.redirect(PAGINA);      // sin conexión (avión): directo a preparar vídeos
  const r = await Promise.race([fetch(e.request).catch(() => null), new Promise(ok => setTimeout(ok, ESPERA * 2, null))]);
  if (nuestra(r) || (r && r.type === 'opaqueredirect')) return r;
  dormido = Date.now() + 20000;
  return new Response(DESPIERTA, {headers: {'Content-Type': 'text/html; charset=utf-8'}});
}
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
async function recibir(peticion) {
  let error = '';
  try {
    const f = (await peticion.formData()).getAll('archivos').filter(x => x instanceof File && x.size);
    await caches.delete('compartido');
    const c = await caches.open('compartido');
    for (const [i, x] of f.entries())
      await c.put('/compartido/' + i, new Response(x, {headers: {'Content-Type': x.type || 'application/octet-stream', 'X-Nombre': encodeURIComponent(x.name || 'video-' + (i + 1) + '.mp4')}}));
    if (!f.length) error = 'vacio';
  } catch (e) { await caches.delete('compartido').catch(() => {}); error = 'espacio'; }
  return Response.redirect(PAGINA + (error ? '?compartir=' + error : ''), 303);
}
// La música la guarda la página (lotes.js, «modo avión»). El reproductor la pide a trozos, y así se los damos
async function musica(e, ruta) {
  const r = await (await caches.open('musica')).match(ruta);
  if (!r) return fetch(e.request);
  const m = /^bytes=(\d+)-(\d*)$/.exec(e.request.headers.get('Range') || '');
  if (!m) return r;
  const b = await r.blob(), a = +m[1], z = Math.min(m[2] ? +m[2] : b.size - 1, b.size - 1);
  if (a > z) return new Response(null, {status: 416, headers: {'Content-Range': `bytes */${b.size}`}});
  return new Response(b.slice(a, z + 1), {status: 206, headers: {'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Length': String(z - a + 1), 'Content-Range': `bytes ${a}-${z}/${b.size}`}});
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), ruta = u.pathname;
  if (u.origin !== self.location.origin) return;
  if (e.request.method === 'POST') { if (ruta === BASE + '/compartir') e.respondWith(recibir(e.request)); return; }
  if (e.request.method !== 'GET') return;
  if (ruta === BASE + '/' && e.request.mode === 'navigate') e.respondWith(portada(e));
  else if (ARCHIVOS.includes(ruta)) e.respondWith(servir(e, ruta));
  else if (ruta.startsWith(BASE + '/static/musica/') && ruta.endsWith('.mp3')) e.respondWith(musica(e, ruta));
});
