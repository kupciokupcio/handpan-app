const C='hp7',F=['./','index.html','rhythms.js','manifest.json','icon.svg','samples/A3.mp3','samples/Bb3.mp3','samples/B3.mp3','samples/C4.mp3','samples/Db4.mp3','samples/D4.mp3','samples/Eb4.mp3','samples/E4.mp3','samples/F4.mp3','samples/Gb4.mp3','samples/G4.mp3','samples/Ab4.mp3','samples/A4.mp3','samples/Bb4.mp3'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request))));
