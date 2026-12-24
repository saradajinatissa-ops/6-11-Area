const C="wargaphalaya-20261225";
const FILES=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("wargaphalaya-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET") return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{
    const font=/fonts\.(googleapis|gstatic)\.com/.test(e.request.url);
    if(font||(r.ok&&new URL(e.request.url).origin===location.origin)){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));}
    return r;
  })));
});
