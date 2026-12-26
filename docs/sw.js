/* Dibangun oleh skrip/bangun_situs.py; jangan diedit langsung.
 * Versi cache = versi di CITATION.cff + sidik isi CSS dan JS. Aset inti disimpan saat pemasangan; halaman dan
 * aset lain disimpan saat pertama dibuka. Halaman: jaringan dulu, cadangan dari cache. Aset: cache dulu.
 */
const VERSI = "geosr-1.0.0-a2b6304a";
const INTI = [
  "./",
  "./assets/gaya.css",
  "./assets/tema.js",
  "./assets/umum.js",
  "./assets/menu-defsa.js",
  "./assets/daftar-sw.js",
  "./assets/gerak.js",
  "./assets/ikon.svg",
  "./manifest.webmanifest",
  "./assets/katex/katex.min.css",
  "./assets/katex/katex.min.js",
  "./assets/font/plus-jakarta-sans-latin-400-normal.woff2",
  "./assets/font/plus-jakarta-sans-latin-600-normal.woff2",
  "./assets/font/plus-jakarta-sans-latin-700-normal.woff2",
  "./assets/font/plus-jakarta-sans-latin-800-normal.woff2",
  "./assets/font/archivo-latin-wdth-normal.woff2"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSI).then((c) => c.addAll(INTI)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((kunci) => Promise.all(kunci.filter((k) => k !== VERSI).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const simpan = (res) => {
    if (res.ok) { const salinan = res.clone(); caches.open(VERSI).then((c) => c.put(req, salinan)); }
    return res;
  };
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(simpan).catch(() => caches.match(req)));
    return;
  }
  e.respondWith(caches.match(req).then((r) => r || fetch(req).then(simpan)));
});
