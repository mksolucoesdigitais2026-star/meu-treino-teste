const C='treinovenda-v8';
const AVISOS='https://meu-treino-avisos.mksolucoesdigitais2026.workers.dev';
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('install',e=>(self.skipWaiting(),e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icone-192.png','icone-512.png','img/frances.jpg','img/infra.jpg','img/martelo.jpg','img/coice.jpg','img/mergulho.jpg','img/lateral.jpg','img/stepup.jpg','img/bicicleta.jpg','img/abdominal.jpg','img/abdutora.jpg','img/afundo.jpg','img/biceps.jpg','img/corpo.jpg','img/extensora.jpg','img/flexaoparede.jpg','img/flexora.jpg','img/garrafas.jpg','img/inclinado.jpg','img/legpress.jpg','img/levantar.jpg','img/mochila.jpg','img/ombro.jpg','img/pelvica.jpg','img/ponte.jpg','img/prancha.jpg','img/pranchaj.jpg','img/puxada.jpg','img/remadabaixa.jpg','img/remadamaq.jpg','img/smith.jpg','img/supino.jpg','img/triceps.jpg','img/h/puxada.jpg','img/h/mergulho.jpg','img/h/abdutora.jpg','img/h/remadamaq.jpg','img/h/afundo.jpg','img/h/pelvica.jpg','img/h/lateral.jpg','img/h/abdominal.jpg','img/h/frances.jpg','img/h/biceps.jpg','img/h/ombro.jpg','img/h/bicicleta.jpg','img/h/flexora.jpg','img/h/smith.jpg','img/h/prancha.jpg','img/h/infra.jpg','img/h/martelo.jpg','img/h/triceps.jpg','img/h/remadabaixa.jpg','img/h/supino.jpg','img/h/coice.jpg','img/h/extensora.jpg','img/h/legpress.jpg','img/h/stepup.jpg','img/h/inclinado.jpg','img/h/pranchaj.jpg','img/h/garrafas.jpg','img/h/mochila.jpg','img/h/ponte.jpg','img/h/flexaoparede.jpg','img/h/corpo.jpg','img/h/levantar.jpg'])))));
self.addEventListener('fetch',e=>e.request.method==='GET'&&e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request))));
self.addEventListener('push',e=>e.waitUntil((async()=>{
 let lista=null;
 try{const s=await self.registration.pushManager.getSubscription();lista=(await (await fetch(AVISOS+'/aviso',{method:'POST',body:JSON.stringify({endpoint:s.endpoint})})).json()).avisos}catch{}
 const titulo=lista?.[0]||(lista?'✅ Notificações ligadas':'⏰ Hora do seu lembrete');
 const texto=lista?.slice(1).join(' · ')||'Toque para abrir o Meu Treino.';
 await self.registration.showNotification(titulo,{body:texto,icon:'icone-192.png',badge:'icone-192.png',tag:'lembrete',renotify:true,vibrate:[300,150,300]});
})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
