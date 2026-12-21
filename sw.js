const V='bun-v1',F=['./','index.html','public.html','config.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(f=>c.add(f).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!='GET'||u.origin!=location.origin)return;
 e.respondWith((async()=>{
  try{const res=await fetch(r);if(res.ok){const c=await caches.open(V);c.put(r,res.clone())}return res}
  catch(_){return (await caches.match(r))||(await caches.match('index.html'))||new Response('ไม่มีอินเทอร์เน็ต',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})}
 })());
});
