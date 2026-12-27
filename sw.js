/* Easy-TIN: con la rete si apre sempre la versione online; senza rete, l'ultima salvata. */
const V='easytin-37d073a290',FILES=["app.js?v=37d073a290", "apple-touch-icon.png", "dolore.html", "f-53461bc4c1.css", "f-ba7c6b6580.css", "f-d2b6d1b6a0.css", "fonts/076f8fd31e21.woff2", "fonts/128ba20ebf23.woff2", "fonts/2be22f5eba82.woff2", "fonts/2cb978b7740e.woff2", "fonts/386222c87c85.woff2", "fonts/3e9c5ad628c0.woff2", "fonts/632855d1d7aa.woff2", "fonts/753ac0501ae2.woff2", "fonts/868a235a9c8b.woff2", "fonts/876101ac618b.woff2", "fonts/9c2bd7b061bb.woff2", "fonts/a0b5f6f0af89.woff2", "fonts/e5509a1e1e93.woff2", "fonts/e9d13a99de43.woff2", "fototerapia.html", "icon-192.png", "icon-512.png", "icon-maskable.png", "index.html", "manifest.webmanifest", "nutrizione.html", "range.html", "sdo.html", "studi.html", "utilita.html"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('easytin-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/versione.json'))return;
 const salvata=()=>caches.open(V).then(c=>c.match(u.pathname.endsWith('/')?'index.html':r,{ignoreSearch:true}));
 if(r.mode==='navigate'){
  const rete=fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(x=>{if(!x.ok)throw 0;return x});
  const attesa=new Promise(ok=>setTimeout(ok,4000)).then(salvata);
  e.respondWith(Promise.race([rete,attesa.then(x=>x||rete)]).catch(()=>salvata().then(x=>x||Response.error())));
 }else e.respondWith(caches.open(V).then(c=>c.match(r)).then(x=>x||fetch(r)));
});
