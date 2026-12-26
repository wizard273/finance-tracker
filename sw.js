const prefix="finance-tracker:"+self.registration.scope+":";
const current=prefix+"apple-icon-v2";
const files=["./index.html","./manifest.webmanifest","./apple-touch-icon.png","./icon-192.png","./icon-512.png"];
const assets=files.map(path=>new URL(path,self.registration.scope).href);
self.addEventListener("install",e=>e.waitUntil((async()=>{
 const c=await caches.open(current);
 await c.addAll(assets.map(url=>new Request(url,{cache:"reload"})));
 await self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==current)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
 const url=new URL(e.request.url);url.hash="";url.search="";
 if(e.request.method!=="GET")return;
 const target=url.href===self.registration.scope?assets[0]:url.href;
 if(!assets.includes(target))return;
 e.respondWith((async()=>{
  const c=await caches.open(current);
  return await c.match(target)||fetch(target);
 })());
});