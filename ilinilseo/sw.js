// 일인일서 서비스 워커: 오프라인에서도 앱이 열리도록 앱 파일과 글꼴만 캐시합니다.
// 사용자 데이터(localStorage·IndexedDB)는 캐시와 무관합니다.
// 앱 파일 구성을 바꾸면 CACHE 버전을 올리세요.
const CACHE = 'il-v3';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
// 버전이 고정된 외부 파일: 글꼴, 형광펜 읽기 엔진(Tesseract.js·코어 wasm·한국어 데이터, 처음 읽을 때 jsDelivr에서 받음)
// 오프라인에서도 읽을 수 있도록 캐시. 한국어 데이터는 Tesseract.js가 IndexedDB에도 따로 캐시함
const STATIC = ['https://fonts.googleapis.com/', 'https://fonts.gstatic.com/', 'https://cdn.jsdelivr.net/npm/tesseract.js', 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('il-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// 다른 앱의 '공유 → 일인일서'(manifest share_target): 링크·글·사진을 받아 IndexedDB 'il-inbox'에 넣고 앱을 연다.
// 받은 내용은 서버로 가지 않는다(이 POST는 서비스 워커가 받아서 끝냄).
function inboxPut(item) {
  return new Promise((res, rej) => {
    const r = indexedDB.open('il-inbox', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('items', { autoIncrement: true });
    r.onerror = () => rej(r.error);
    r.onsuccess = () => { const t = r.result.transaction('items', 'readwrite'); t.objectStore('items').add(item); t.oncomplete = res; t.onerror = () => rej(t.error); };
  });
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method === 'POST' && new URL(req.url).pathname.endsWith('/share')) {
    e.respondWith((async () => {
      try {
        const fd = await req.formData();
        const images = fd.getAll('images').filter(f => f && typeof f === 'object' && f.size);
        await inboxPut({ at: Date.now(), title: String(fd.get('title') || ''), text: String(fd.get('text') || ''), url: String(fd.get('url') || ''), images });
      } catch (err) { /* 받지 못하면 그냥 앱만 연다 */ }
      return Response.redirect(new URL('./?share=1', self.registration.scope).href, 303);
    })());
    return;
  }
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
