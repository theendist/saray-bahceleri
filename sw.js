// Saray Bahçeleri · çevrimdışı önbellek (sürüm 202612031044)
const C='sb-202612031044', ASSETS=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','app.bin?v=202612031044'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('sb-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request; if(r.method!=='GET')return; const u=new URL(r.url);
  if(u.origin===location.origin&&(r.mode==='navigate'||u.pathname.endsWith('.html'))){ // sayfa: önce ağ, yoksa önbellek
    e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{const y=x.clone(); caches.open(C).then(c=>c.put('index.html',y)); return x}).catch(()=>caches.match('index.html'))); return; }
  if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){ // diğerleri: önce önbellek
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone(); caches.open(C).then(c=>c.put(r,y))} return x}))); }
});
