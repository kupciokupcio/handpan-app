const C='hp15',N=['A3','D4','E4','F4','G4','A4','Bb4','C5','D5'],F=['./','index.html','rhythms.js','yt_courses.js','manifest.json','icon.svg'];
N.forEach(n=>[1,2,3].forEach(v=>F.push('samples_hang/'+n+'_'+v+'.mp3')));
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request))));
