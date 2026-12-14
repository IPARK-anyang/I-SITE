/* 홈 화면 앱용 — 화면 틀만 기억해 두고, 자료는 항상 새로 받아요 (오래된 화면이 남지 않게 '먼저 새로 받기') */
const CACHE = 'hub-v8';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // 구글(프로그램) 쪽은 손대지 않음
  /* 브라우저가 10분 동안 옛 화면을 기억하지 않게: 매번 서버에 바뀌었는지 물어봄 (안 바뀌었으면 금방 끝남) */
  e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./'))));
});
