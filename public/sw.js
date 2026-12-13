/* Bangalore Iyengar Bakery — base-path aware, app-scoped offline cache. */
const CACHE_PREFIX = 'bi-bakery-'
const CACHE = `${CACHE_PREFIX}shell-v2`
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
  // Let the browser serve native media and Range requests directly; caching a 206
  // response can break video seeking/playback and retain incomplete media files.
  if (request.method !== 'GET' || request.headers.has('range')) return
  const url = new URL(request.url)
  if (/\.(?:mp4|webm|mov|m4v)$/i.test(url.pathname)) return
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
