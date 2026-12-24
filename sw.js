/* Offline support for the archive.
   To publish an update: change your files, bump VERSION below, push.
   The next time someone opens the app online, they get the new version. */
const VERSION = 'v10';
const CORE_CACHE = 'archive-core-' + VERSION;
const MEDIA_CACHE = 'archive-media-v1'; // kept across versions so big files aren't re-downloaded

const CORE = [
  './', 'index.html', 'shared.css', 'christmas.css', 'christmas.js', 'soi-xmas.css', 'map-xmas.css', 'manifest.json',
  'icons/icon-192.png', 'icons/icon-512.png',
  'sol-and-chippy/', 'sol-and-chippy/index.html',
  'soi-message-board/', 'soi-message-board/index.html',
  'wrapped/', 'wrapped/index.html', 'wrapped/wrapped.js',
  'map-of-meanings/', 'map-of-meanings/index.html',
  // libraries and fonts the pages load from other sites
  'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'
];

// Pictures and music. Anything missing is skipped, so add files whenever you like.
const MEDIA = [
  ...Array.from({ length: 13 }, (_, i) => 'bg/photo' + String(i + 1).padStart(2, '0') + '.jpg'),
  ...['sad', 'stressed', 'anxious', 'mad', 'confused', 'happy'].map(n => 'soi-message-board/audio/' + n + '.mp3'),
  ...['Akim','Catpit_Bahay','Louie','Maki','Mister_ipis','Niamh','chippy','good_mingming','handsome_cat','lagi','manga_and_spidey','solandchippy'].map(n => 'soi-message-board/game/' + n + '.jpg'),
  ...['1st','2nd','3rd','4th','5th','6th','7th','8th','9th','10th','11th','12th'].map(n => 'soi-message-board/photos/' + n + '.png'),
  ...['13th','14th','15th','16th','17th'].map(n => 'soi-message-board/photos/' + n + '.jpg'),
  'wrapped/fade-into-you.mp3'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const core = await caches.open(CORE_CACHE);
    await Promise.allSettled(CORE.map(u => core.add(new Request(u, { cache: 'reload' }))));
    const media = await caches.open(MEDIA_CACHE);
    await Promise.allSettled(MEDIA.map(async u => {
      if (await media.match(u)) return;
      const r = await fetch(u);
      if (r.ok) await media.put(u, r);
    }));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keep = [CORE_CACHE, MEDIA_CACHE];
    for (const k of await caches.keys()) if (!keep.includes(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

// Audio asks for byte ranges; answer them from the cached full file.
async function rangeFromCache(req) {
  const cache = await caches.open(MEDIA_CACHE);
  let res = await cache.match(req.url);
  if (!res) {
    const full = await fetch(req.url);
    if (!full.ok) return full;
    await cache.put(req.url, full.clone());
    res = full;
  }
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  let start = m && m[1] ? parseInt(m[1], 10) : 0;
  let end = m && m[2] ? parseInt(m[2], 10) : buf.byteLength - 1;
  end = Math.min(end, buf.byteLength - 1);
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + buf.byteLength,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.endsWith('.apk')) return; // the game download always comes straight from the server

  if (req.headers.has('range')) { e.respondWith(rangeFromCache(req)); return; }

  const sameOrigin = url.origin === location.origin;
  const isMedia = sameOrigin && /\.(mp3|jpe?g|png|webp|gif)$/i.test(url.pathname) && !url.pathname.includes('/icons/');

  // Pictures, music, fonts, libraries: use the saved copy, refresh it quietly in the background.
  if (isMedia || !sameOrigin) {
    e.respondWith((async () => {
      const cache = await caches.open(isMedia ? MEDIA_CACHE : CORE_CACHE);
      const hit = await cache.match(req);
      const refresh = fetch(req).then(r => { if (r.ok || r.type === 'opaque') cache.put(req, r.clone()); return r; }).catch(() => null);
      return hit || (await refresh) || Response.error();
    })());
    return;
  }

  // Pages, styles, scripts: newest version when online, saved copy when offline.
  e.respondWith((async () => {
    const cache = await caches.open(CORE_CACHE);
    try {
      const r = await fetch(req);
      if (r.ok) cache.put(req, r.clone());
      return r;
    } catch (_) {
      return (await cache.match(req, { ignoreSearch: true })) ||
             (req.mode === 'navigate' ? await cache.match('index.html') : null) ||
             Response.error();
    }
  })());
});
