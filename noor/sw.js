self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.destination==='audio'||r.headers.has('range'))return;
e.respondWith(caches.open('noor1').then(c=>fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>c.match(r))))});
