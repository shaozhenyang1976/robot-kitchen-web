/* Generated. Cache robot-kitchen-43f48e1f8a15. */
const CACHE = 'robot-kitchen-43f48e1f8a15'
const FILES = ["assets/blockly-GqrSFbaQ.js","assets/blocks-yXJvYYBc.js","assets/editor-DvnanUNn.js","assets/index-BtonC7qh.css","assets/index-DQx-oNz3.js","assets/phaser-DdPb76dd.js","assets/types-XupxPHtg.js","blockly-media/1x1.gif","blockly-media/click.mp3","blockly-media/delete-icon.svg","blockly-media/delete.mp3","blockly-media/disconnect.mp3","blockly-media/dropdown-arrow.svg","blockly-media/foldout-icon.svg","blockly-media/handclosed.cur","blockly-media/handdelete.cur","blockly-media/handopen.cur","blockly-media/pilcrow.png","blockly-media/quote0.png","blockly-media/quote1.png","blockly-media/resize-handle.svg","blockly-media/sprites.png","blockly-media/sprites.svg","favicon.svg","index.html","sfx/confused.mp3","sfx/laughter.mp3","sfx/uh-oh.mp3"]

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    let cache
    try { cache = await caches.open(CACHE) } catch { return }
    await Promise.all(FILES.map(async (file) => {
      try {
        const request = new URL(file, self.registration.scope)
        const response = await fetch(request)
        if (response.ok && response.status === 200 && response.type === 'basic') await cache.put(request, response)
      } catch { /* full, blocked, or missing */ }
    }))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', (event) => {
  event.waitUntil(purgeIfAlone())
})

async function purgeIfAlone() {
  const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
  const controlled = await self.clients.matchAll({ type: 'window' })
  if (all.length > controlled.length) return
  const keys = await caches.keys()
  await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  const url = new URL(event.request.url)
  if (url.origin !== self.location.origin) return
  event.respondWith(fromCache(event.request))
})

async function fromCache(request) {
  let cache = null
  try { cache = await caches.open(CACHE) } catch {
    try { return await fetch(request) } catch { return Response.error() }
  }
  const cached = await cache.match(request, { ignoreSearch: true })
  if (cached) return cached
  if (request.mode === 'navigate') {
    const index = await cache.match(new URL('index.html', self.registration.scope), { ignoreSearch: true })
    if (index) return index
  }
  try {
    const response = await fetch(request)
    if (response.ok && response.status === 200 && response.type === 'basic') {
      try { await cache.put(request, response.clone()) } catch { /* full or blocked */ }
    }
    return response
  } catch {
    return Response.error()
  }
}
