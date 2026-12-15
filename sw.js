const V='fieldkit-30',F=['./','index.html','style.css','core.js','scan.js','live.js','measure.js','day.js','logo.svg','icon.png','manifest.json','ort.min.js','ort-wasm-simd-threaded.mjs','ortwasm.aa','ortwasm.ab','reader.onnx','reader-chars.js','reader.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fieldkit-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),font=u.hostname.endsWith('fontshare.com');if(e.request.method!=='GET'||(u.origin!==location.origin&&!font))return;
e.respondWith(caches.match(e.request,{ignoreSearch:!font}).then(r=>r||fetch(e.request).then(n=>{if(font&&(n.ok||n.type==='opaque')){const c=n.clone();caches.open(V).then(x=>x.put(e.request,c))}return n})))});
