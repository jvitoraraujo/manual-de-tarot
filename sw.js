// Textos e código: rede primeiro (atualizações chegam sozinhas), cache se estiver offline.
// Imagens e fontes: cache primeiro, guardadas conforme são usadas.
const BASE="tarot-base-v2",MIDIA="tarot-midia-v1"; // mude o v1 da mídia ao trocar uma imagem
const ARQ=["./","estilo.css","app.js","dados/cartas.js","dados/tiragens.js","dados/referencia.js","pwa.js","manifest.webmanifest","assets/deva/favicon.ico","assets/deva/icon-192.png","img/waite/verso.jpg","img/marselha/verso.jpg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(BASE).then(c=>c.addAll(ARQ.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
// Só apaga caches deste app: o domínio github.io é compartilhado com outros projetos.
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("tarot-")&&n!==BASE&&n!==MIDIA).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Entrega a resposta na hora e grava no cache em segundo plano.
function guardar(e,nome,req,res){if(res.ok||res.type==="opaque"){const copia=res.clone();e.waitUntil(caches.open(nome).then(c=>c.put(req,copia)).catch(()=>{}))}return res}
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
const local=u.origin===location.origin,fonte=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
if(!local&&!fonte)return;
if(fonte||/\.(jpg|png|svg|ico)$/.test(u.pathname))e.respondWith(caches.match(r).then(h=>h||fetch(r).then(s=>guardar(e,MIDIA,r,s))));
else e.respondWith(fetch(r,{cache:"no-cache"}).then(s=>guardar(e,BASE,r,s)).catch(async()=>(await caches.match(r,{ignoreSearch:true}))||(r.mode==="navigate"&&await caches.match("./"))||Response.error()))});
