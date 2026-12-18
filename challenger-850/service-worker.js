const PREFIX='cl850-fuel-'+self.registration.scope+'-';
const CACHE=PREFIX+'v3.20-reopened-20261218'+'-feedback-3.21'+'-reply-3.22'+'-report-3.23'+'-format-3.24'+'-feedback-ui-3.25'+'-holding-ui-3.26'+'-altn-ui-3.27'+'-altn-text-3.28'+'-auto-only-3.29'+'-default-fl350'+'-result-headings-3.30'+'-grouped-reserves-3.31'+'-details-cleanup';
const base=self.registration.scope;
const urls=['./','./index.html','./manifest.webmanifest','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png'].map(p=>new URL(p,base).href);
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(urls.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting();})());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})());});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||!req.url.startsWith(base))return;if(req.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(new URL('./index.html',base).href))||fetch(req);})());return;}if(urls.includes(req.url))event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req);})());});
