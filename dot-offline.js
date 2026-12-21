// Retire the previous worker on browsers that already installed it.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await caches.delete('mld-shadow-1');
  await self.registration.unregister();
})()));
