
const cacheName = "darflow:/darflow-app/:1797613867327";
const cachePrefix = "darflow:/darflow-app/:";
const base = "/darflow-app/";
const assets = ["/darflow-app/index.html","/darflow-app/manifest.webmanifest","/darflow-app/darflow.svg","/darflow-app/icon-192.png","/darflow-app/icon-512.png","/darflow-app/media/inter.woff2","/darflow-app/media/market.jpg","/darflow-app/media/harira.jpg","/darflow-app/media/tajine.jpg","/darflow-app/media/lunchbox.jpg","/darflow-app/assets/index-iNpRRYUi.css","/darflow-app/assets/index-q82a4PDe.js","/darflow-app/assets/dist-C17TRg1Q.js"];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(assets.map(url => new Request(url, { cache: 'reload' })))));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== cacheName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(base)) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      return (await cache.match(base + 'index.html')) || fetch(request);
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    // The prebuilt assets are identical for every request origin header.
    return (await cache.match(request, { ignoreVary: true })) || fetch(request);
  })());
});
