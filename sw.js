const PREFIX = 'headache-note:' + self.registration.scope + ':';
const CACHE = PREFIX + 'v4.0.0';
const INDEX = new URL('index.html', self.registration.scope).href;
const ASSETS = ['./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./icons/icon.svg'];
self.addEventListener('install', event => {
  event.waitUntil((async () => { const cache = await caches.open(CACHE); await cache.addAll(ASSETS.map(path => new Request(new URL(path,self.registration.scope),{cache:'reload'}))); await self.skipWaiting(); })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => { for(const key of await caches.keys()) if(key.startsWith(PREFIX)&&key!==CACHE) await caches.delete(key); await self.clients.claim(); })());
});
self.addEventListener('fetch', event => {
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
  if(req.mode==='navigate'){
    event.respondWith((async()=>{try{const response=await fetch(req);if(response.ok)return response;if(response.status<500)return response;}catch{}return (await caches.open(CACHE)).match(INDEX).then(r=>r||Response.error());})());
  }else if(ASSETS.some(path=>new URL(path,self.registration.scope).href===req.url)){
    event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req);})());
  }
});
