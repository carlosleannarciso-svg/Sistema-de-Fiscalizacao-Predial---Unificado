// Guarda o app no aparelho para funcionar sem internet (fóruns com sinal fraco).
// Com internet, busca sempre a versão mais nova do GitHub; sem internet, usa a cópia guardada.
// Os caches deste app começam com "relfoto-": outros apps do mesmo GitHub (ex.: o Simulador) não são tocados.
const PREFIXO = 'relfoto-';
const CACHE = PREFIXO + 'v8';
const ARQUIVOS = ['./', './index.html', './jspdf.umd.min.js', './manifest.webmanifest', './icone-192.png', './icone-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXO) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Primeiro a internet (sem cache do navegador); se falhar, a cópia guardada.
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(resp => {
        if (resp.ok) { const copia = resp.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
        return resp;
      })
      .catch(() => caches.open(CACHE).then(c => c.match(req).then(r => r || c.match('./index.html'))))
  );
});
