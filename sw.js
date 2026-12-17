// Keeps the app's own files on the device so it opens without internet.
// Always tries the network first, so a new version is picked up when online.
// Bank data is not handled here; the app keeps it in IndexedDB.
// The cache name is different from the Hormony House Ledger's, so the two apps
// never touch each other's files even though they share the github.io address.
const CACHE = 'bank-ledger-v1';
const FILES = ['./', 'index.html', 'config.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  // Only remove older versions of this app's own cache.
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith('bank-ledger-') && key !== CACHE)
      .map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

async function refill(cache) {
  const have = new Set((await cache.keys()).map(request => new URL(request.url).pathname));
  const scope = new URL(self.registration.scope).pathname;
  const missing = FILES.filter(file => file !== './' && !have.has(scope + file));
  if (missing.length) await cache.addAll(missing).catch(() => {});
}

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  const scope = new URL(self.registration.scope);
  const path = url.pathname.startsWith(scope.pathname) ? url.pathname.slice(scope.pathname.length) : null;
  if (path === null) return;
  const isPage = request.mode === 'navigate';
  if (!isPage && !FILES.includes(path)) return;
  const key = isPage ? './' : path;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(key, response.clone());
      // Another app on the same github.io address may have cleared this cache
      // (the Hormony House Ledger removes caches that are not its own when it
      // updates). Refill it whenever the app opens online.
      if (isPage && response.ok) event.waitUntil(refill(cache));
      return response;
    } catch {
      return (await cache.match(key)) || Response.error();
    }
  })());
});
