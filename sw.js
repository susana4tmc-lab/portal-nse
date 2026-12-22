// Funciona sem rede: guarda o portal e usa sempre a versão mais recente quando há rede.
const C='portal-nse-v7';
const BASE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','apps/diabetes.png','apps/alergias.png','apps/epilepsia.png','apps/asma.png','qr-portal-nse.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(new URL(r.url).pathname.startsWith('/_vercel/'))return; if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{if(res.ok&&res.status===200){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
});
