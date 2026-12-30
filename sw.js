/* العالمية للأغذية — service worker */
const VERSION = 'alamia-v15';
const SHELL = [
  './',
  './index.html',
  './app.js',
  './config.js',
  './bg-header.webp',
  './bg-legumes.webp',
  './bg-grains.webp',
  './bg-herbs.webp',
  './bg-meals.webp',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './icon-admin-192.png',
  './icon-admin-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => c.addAll(SHELL).catch(() => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    // بنخزّن صفحة التطبيق بس (الجذر أو index.html) — مش أي صفحة تانية تفتح
    const isAppPage = /^\/(alamia-orders\/)?(index\.html)?$/.test(url.pathname);
    e.respondWith(
      fetch(req)
        .then(res => {
          if (isAppPage && res && res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then(c => c.put('./index.html', copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});

/* ---------- إشعار الأوردر ---------- */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const target = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const c of list) {
        if ('focus' in c) { try { c.navigate(target); } catch (err) {} return c.focus(); }
      }
      return self.clients.openWindow(target);
    })
  );
});
