// Daily reminder. The push carries no content: the text is fixed here.
const TEXT='ຢ່າລືມຫມາຍສິ່ງທີ່ເຮັດແລ້ວມື້ນີ້ເດີ້';
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('push',e=>e.waitUntil(registration.showNotification('ວຽກບ້ານ',{body:TEXT,icon:'icon-192.png',tag:'daily',renotify:true,lang:'lo'})));
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():clients.openWindow('./')))});
