var CACHE="trade-journal-v2";
var FILES=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==CACHE}).map(function(n){return caches.delete(n)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(function(hit){
    return hit||fetch(e.request).then(function(res){
      if(res&&res.ok&&new URL(e.request.url).origin===location.origin){var cp=res.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp)})}
      return res;
    }).catch(function(){return caches.match("index.html")});
  }));
});
