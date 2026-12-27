const F=['./','index.html','manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open('khata-v1').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(!e.request.url.endsWith('/listen'))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
