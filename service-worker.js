/* Sri Ramanjaneya PG Manager - service worker. Caches app files only; it never touches LocalStorage/IndexedDB data. */
const VERSION='18.0.0', CACHE='srpg-pwa-v'+VERSION;
const ASSETS=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-512-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)))}); /* no skipWaiting: the page asks, after the user confirms */
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('srpg-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))))});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(CACHE);const nav=r.mode==='navigate';
const hit=nav?(await c.match('index.html')||await c.match('./')):await c.match(r,{ignoreSearch:true});if(hit)return hit;
try{const res=await fetch(r);if(res&&res.ok)c.put(r,res.clone());return res}catch(err){if(nav){const f=await c.match('index.html');if(f)return f}return new Response('Offline',{status:503})}})())});
