// Network first, so updates show at once; the saved copy is used when offline.
const CACHE = 'vj-v1'
const FILES = ['./', './index.html', './config.js', './manifest.json', './icon-192.png', './icon-512.png']
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())))
self.addEventListener('fetch', e => {
  const r = e.request
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return   // never cache database data
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)) }
    return res
  }).catch(() => caches.match(r, { ignoreSearch: true })))
})
