const V='basket-v3';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','lib/tesseract.min.js','lib/worker.min.js','lib/eng.traineddata.gz','lib/tesseract-core-lstm.wasm.js','lib/tesseract-core-simd-lstm.wasm.js','lib/tesseract-core-relaxedsimd-lstm.wasm.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  // app page: network first so updates arrive, cache when offline; big libs: cache first
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
