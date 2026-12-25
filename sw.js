/* Reminders only: shows notifications and brings the planner back when one is clicked. It does not cache or send anything. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{
 const d=e.notification.data||{};e.notification.close();
 e.waitUntil((async()=>{
  const L=await self.clients.matchAll({type:'window',includeUncontrolled:true}),c=L.find(x=>x.url.startsWith(self.registration.scope));
  if(!c)return self.clients.openWindow('./');
  if(e.action=='done')c.postMessage({rem:'done',d});else{try{await c.focus()}catch(_){}}
 })());
});
