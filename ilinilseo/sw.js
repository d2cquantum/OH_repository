// 일인일서 서비스 워커: 오프라인에서도 앱이 열리도록 앱 파일과 글꼴만 캐시합니다.
// 사용자 데이터(localStorage·IndexedDB)는 캐시와 무관합니다.
// Claude API 요청(api.anthropic.com)은 건드리지 않습니다. 앱 파일 구성을 바꾸면 CACHE 버전을 올리세요.
const CACHE = 'il-v1';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
// 버전이 고정된 외부 파일: 글꼴, Anthropic SDK(형광펜 읽기를 처음 쓸 때 불러옴)
const STATIC = ['https://fonts.googleapis.com/', 'https://fonts.gstatic.com/', 'https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.8.0/'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('il-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (STATIC.some(p => req.url.startsWith(p))) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // 화면: 네트워크 우선(새 버전 반영), 실패하면 캐시
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put('index.html', copy));
      return res;
    }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
