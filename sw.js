// keeps the loader on the iPad, so that the app also opens without the internet. The locked files are kept by the loader itself
const C = 'akb-page', KEEP = ['./', 'icon.png'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(KEEP))); });
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => { const u = new URL(e.request.url), page = e.request.mode === 'navigate'; if (e.request.method !== 'GET' || u.origin !== location.origin || !(page || u.pathname.endsWith('icon.png'))) return; const k = page ? './' : 'icon.png';
  e.respondWith((async () => { const c = await caches.open(C), old = await c.match(k), net = fetch(k, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(k, r.clone()); return r; }); if (old) { e.waitUntil(net.catch(() => {})); return old; } return net; })()); });
