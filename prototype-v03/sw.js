const CACHE='geodjibouti-shell-v1';
const ASSETS=['./','index.html','app.js','recherche-v3.js','analyse-v3.js','atelier-v3.js','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin||u.pathname.includes('/api/'))return;
 const allowed=ASSETS.map(p=>new URL(p,self.registration.scope).href);
 if(!allowed.includes(u.href))return;
 e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});