self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  const open=list.find(c=>c.url.startsWith(self.registration.scope));
  return open?open.focus():clients.openWindow(self.registration.scope);
 }));
});
