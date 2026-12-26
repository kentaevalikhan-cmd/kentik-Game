const C='snowline-v1';
const FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Network first, so a new upload arrives; the saved copy is used offline.
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 const abs=f=>new URL(f,self.registration.scope).href;
 const key=r.mode==='navigate'?abs('./'):u.href;
 if(!FILES.map(abs).includes(key))return;
 e.respondWith(fetch(r).then(res=>{
  if(res.ok&&!res.redirected){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,copy)))}
  return res;
 }).catch(()=>caches.match(key)));
});
