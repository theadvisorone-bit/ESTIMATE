const C='estimate-v1',F=['./','index.html','manifest.json','logo.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  e.respondWith(fetch(r).then(x=>{if(x&&x.ok){const k=x.clone();caches.open(C).then(y=>y.put(r,k))}return x}).catch(()=>caches.match(r).then(c=>c||caches.match('index.html'))))});
