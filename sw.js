// yuv3.1 §18 Service Worker — 자동 업데이트용
const CACHE_NAME = 'yeon-yt-v1';
const CORE_FILES = ['/', '/index.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(CORE_FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // index.html과 version.json은 항상 네트워크 우선 (no-cache)
  const url = new URL(e.request.url);
  if (url.pathname === '/' || url.pathname === '/index.html' || url.pathname === '/version.json') {
    e.respondWith(
      fetch(e.request).then(r => {
        const copy = r.clone();
        caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
        return r;
      }).catch(() => caches.match(e.request))
    );
    return;
  }
  // 나머지는 캐시 우선
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
