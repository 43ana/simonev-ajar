/* Service worker SIMONEV-Ajar. Hanya menyimpan berkas tampilan. Data dari server tidak pernah disimpan di sini. */
const VERSI = 'simonev-ajar-3.0.0';
const BERKAS = ['./', './css/style.css', './css/inter.woff2', './js/config.js', './js/hitung.js', './js/app.js', './js/evaluasi.js', './manifest.json', './ikon/ikon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSI).then((c) => c.addAll(BERKAS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  // Hanya cache milik aplikasi ini. Situs lain di akun GitHub yang sama tidak disentuh.
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('simonev-ajar-') && x !== VERSI).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin) return;   // server Apps Script langsung ke jaringan
  e.respondWith(caches.open(VERSI).then(async (c) => {
    const kunci = q.mode === 'navigate' ? './' : q, ada = await c.match(kunci, { ignoreSearch: true });
    const baru = fetch(q.mode === 'navigate' ? './' : q.url, { cache: 'no-cache' }).then((r) => { if (r.ok) c.put(kunci, r.clone()); return r; });
    if (/\/config\.js$/.test(u.pathname)) return baru.catch(() => ada || Response.error());   // alamat server selalu yang terbaru
    if (ada) { e.waitUntil(baru.catch(() => {})); return ada; }
    return baru;
  }));
});
