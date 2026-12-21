const V='bun-v3',F=['./','index.html','public.html','config.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(f=>c.add(f).catch(()=>{})))));self.skipWaiting()});
// ลบเฉพาะแคชเก่าของระบบนี้ ไม่แตะของระบบอื่นที่อยู่โดเมนเดียวกัน
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bun-')&&x!=V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!='GET'||u.origin!=location.origin)return;
 e.respondWith((async()=>{
  const c=await caches.open(V),old=await c.match(r,{ignoreSearch:true});
  const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res});
  try{
   // สัญญาณอ่อน: รอ 4 วินาที แล้วใช้ไฟล์ที่เก็บไว้
   return await(old?Promise.race([net,new Promise((_,no)=>setTimeout(no,4000))]):net);
  }catch(_){return old||(await c.match('index.html'))||new Response('ไม่มีอินเทอร์เน็ต',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})}
 })());
});
