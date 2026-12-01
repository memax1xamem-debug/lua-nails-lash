
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const adminURL =
    "https://memax1xamem-debug.github.io/lua-nails-lash/admin.html";

  event.waitUntil(
    clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(async (ventanas) => {
      for (const ventana of ventanas) {
        if (
          ventana.url === adminURL &&
          "focus" in ventana
        ) {
          return ventana.focus();
        }
      }

      return clients.openWindow(adminURL);
    })
  );
});

importScripts(
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"
);

importScripts(
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyC4mgKf-7RDG9CFL6sc9RSuqG_7ZJysKUU",
  authDomain: "lua-nails-lash.firebaseapp.com",
  projectId: "lua-nails-lash",
  storageBucket: "lua-nails-lash.firebasestorage.app",
  messagingSenderId: "760291015064"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const datos = payload.data || {};

  return self.registration.showNotification(
    datos.titulo || "Lua Nails & Lash",
    {
      body: datos.mensaje || "Nuevo turno solicitado",
      icon: "/lua-nails-lash/logo.png",
      badge: "/lua-nails-lash/logo.png",
      tag: datos.turnoId || "nuevo-turno",
      vibrate: [200, 100, 200]
    }
  );
});
