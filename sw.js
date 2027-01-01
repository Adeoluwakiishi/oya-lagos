// Newest version when online, last saved copy when offline.
const C='oya-2',F=['./','index.html','events.json','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('oya-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
 e.respondWith(fetch(e.request,u.origin===location.origin?{cache:'no-cache'}:undefined).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))))});
// Reminders that people set in the app. Chrome on Android wakes this about once a day for an installed app.
async function remind(ahead){const c=await caches.open('reminders-1'),r=await c.match('reminders.json');if(!r)return;const l=await r.json(),now=Date.now();
 const s=await c.match('sent.json'),sent=s?await s.json():{};let ch=0;
 for(const x of l)if(x.at<=now+ahead&&now<x.until&&sent[x.id]!==x.at){await self.registration.showNotification(x.title,{body:x.body,tag:x.id,icon:'icon-192.png',data:x.id});sent[x.id]=x.at;ch=1}
 if(ch)await c.put('sent.json',new Response(JSON.stringify(sent)))}
self.addEventListener('periodicsync',e=>{if(e.tag==='reminders')e.waitUntil(remind(432e5))});
self.addEventListener('message',e=>{if(e.data==='reminders'&&Notification.permission==='granted')e.waitUntil(remind(0))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL('./#'+e.notification.data,self.registration.scope).href;e.waitUntil(clients.matchAll({type:'window'}).then(async w=>{if(w[0]){await w[0].focus();return w[0].navigate(u)}return clients.openWindow(u)}))});
