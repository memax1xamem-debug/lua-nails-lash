self.addEventListener('notificationclick',event=>{
  event.notification.close();
  const url=new URL('./admin.html',self.registration.scope).href;
  event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(windows=>{
    const existing=windows.find(w=>w.url===url);
    return existing?existing.focus():clients.openWindow(url);
  }));
});
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:'AIzaSyC4mgKf-7RDG9CFL6sc9RSuqG_7ZJysKUU',authDomain:'lua-nails-lash.firebaseapp.com',projectId:'lua-nails-lash',storageBucket:'lua-nails-lash.firebasestorage.app',messagingSenderId:'760291015064',appId:'1:760291015064:web:7f88e4bed9a57977fb93ed'});
firebase.messaging().onBackgroundMessage(payload=>{
  const d=payload.data||{};
  return self.registration.showNotification(d.titulo||'Lua Nails & Lash',{body:d.mensaje||'Nuevo turno solicitado',icon:'/lua-nails-lash/logo.png',tag:d.turnoId||'nuevo-turno'});
});
