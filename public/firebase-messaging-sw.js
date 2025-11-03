importScripts("https://www.gstatic.com/firebasejs/9.6.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.6.1/firebase-messaging-compat.js");

// Cấu hình Firebase
const firebaseConfig = { 
  apiKey : "AIzaSyAzR5XBCn8yrUwtzVfNsppO-RlB99CUzO8" , 
  authDomain : "unistream-11df3.firebaseapp.com" , 
  projectId : "unistream-11df3" , 
  storageBucket : "unistream-11df3.firebasestorage.app" , 
  messagingSenderId : "441607286843" , 
  appId : "1:441607286843:web:94ae00e41ab4bba561ac1e" , 
  measurementId : "G-8WDK2S0YLE" 
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// Xử lý thông báo khi app ở chế độ background
messaging.onBackgroundMessage((payload) => {
  alert(payload.notification.title);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: "/firebase-logo.png",
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
