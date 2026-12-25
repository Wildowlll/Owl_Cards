// 파일이 바뀌면 VER도 바뀌어 새로 받는다
const VER='owl-66e69cf653',FONT='owl-font';
const FILES=["index.html", "manifest.webmanifest", "icon/192.png", "icon/512.png", "icon/512m.png", "img/back.webp", "img/c01.webp", "img/c02.webp", "img/c03.webp", "img/c04.webp", "img/c05.webp", "img/c06.webp", "img/c07.webp", "img/c08.webp", "img/c09.webp", "img/c10.webp", "img/c11.webp", "img/c12.webp", "img/c201.webp", "img/c202.webp", "img/c203.webp", "img/c204.webp", "img/c205.webp", "img/c206.webp", "img/c207.webp", "img/c208.webp", "img/c209.webp", "img/c210.webp", "img/c211.webp", "img/c212.webp", "img/pack-alley.webp", "img/pack-frost.webp", "img/pack-garden.webp", "img/pack-gold.webp", "img/pack-star.webp", "img/r301.webp", "img/r302.webp", "img/r303.webp", "img/r304.webp", "img/r305.webp", "img/r306.webp", "img/r307.webp", "img/r308.webp", "img/r309.webp", "img/r310.webp", "img/r311.webp", "img/r312.webp", "img/r313.webp", "img/r314.webp", "img/r315.webp", "img/r316.webp", "img/r317.webp", "img/r318.webp", "img/r319.webp", "img/r320.webp", "img/r321.webp", "img/r322.webp", "img/r323.webp", "img/r324.webp", "img/s01.webp", "img/s02.webp", "img/s03.webp", "img/s04.webp", "img/s05.webp", "img/s06.webp", "img/s07.webp", "img/s08.webp", "img/s09.webp", "img/s10.webp", "img/s11.webp", "img/s12.webp", "img/s201.webp", "img/s202.webp", "img/s203.webp", "img/s204.webp", "img/s205.webp", "img/s206.webp", "img/s207.webp", "img/s208.webp", "img/s209.webp", "img/s210.webp", "img/s211.webp", "img/s212.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VER).then(c=>c.addAll(['./',...FILES].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('owl-')&&x!==VER&&x!==FONT).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.host)){ // 글꼴도 한 번 받으면 오프라인에서 쓴다
  e.respondWith(caches.open(FONT).then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r})));return}
 if(u.origin!==location.origin)return;
 if(e.request.mode==='navigate'){ // 화면은 새 버전 먼저, 안 되면 저장본
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(VER).then(c=>c.put('./',k))}return r}).catch(()=>caches.open(VER).then(c=>c.match('./'))));return}
 e.respondWith(caches.open(VER).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
