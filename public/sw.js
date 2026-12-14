/* Bangalore Iyengar Bakery — base-path aware, app-scoped offline cache.
   The shell cache marker below is stamped with a build-derived hash by the
   Vite build (see serviceWorkerCacheVersion in vite.config.ts), so every
   deploy gets a fresh cache name and the activate handler evicts the old
   one — including stale hashed assets from previous deploys. */
const CACHE_PREFIX = 'bi-bakery-'
const CACHE = `${CACHE_PREFIX}shell-v3`
const SHELL = ['./', './manifest.webmanifest', './favicon.svg'].map(
  (path) => new URL(path, self.registration.scope).href,
)

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request)
        if (response.ok) {
          const cache = await caches.open(CACHE)
          await cache.put(url.href, response.clone())
        }
        return response
      } catch {
        const cache = await caches.open(CACHE)
        return (await cache.match(SHELL[0])) || Response.error()
      }
    })())
    return
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE)
    const cached = await cache.match(request)
    if (cached) return cached
    const response = await fetch(request)
    if (response.ok && (response.type === 'basic' || response.type === 'default')) {
      await cache.put(request, response.clone())
    }
    return response
  })())
})
