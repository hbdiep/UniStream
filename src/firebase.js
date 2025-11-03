import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = { 
  apiKey : "AIzaSyAzR5XBCn8yrUwtzVfNsppO-RlB99CUzO8" , 
  authDomain : "unistream-11df3.firebaseapp.com" , 
  projectId : "unistream-11df3" , 
  storageBucket : "unistream-11df3.firebasestorage.app" , 
  messagingSenderId : "441607286843" , 
  appId : "1:441607286843:web:94ae00e41ab4bba561ac1e" , 
  measurementId : "G-8WDK2S0YLE" 
};

// Khởi tạo Firebase App
const app = initializeApp(firebaseConfig);

// Khởi tạo Cloud Messaging
const messaging = getMessaging(app);

// Request notification permission from user.
export const requestPermission = async () => {
    try {
        const currentToken = await getToken(messaging, {
            vapidKey: "BN-NBG1RkqBxCwp1V0hOh0RWIXB4ENX95bjd7zSVCvQ7-Kk9pwrNBMYS4DfCpU6rP17NJXkUMZ97D9n4OywxFZY",
          });
        return currentToken;
    } catch (error) {
        console.error("Cannot get token: :", error);
    }
};

// Listen for messages from FCM while the page is open
export const onMessageListener = () =>
    new Promise((resolve) => {
      onMessage(messaging, (payload) => {
        console.log("Message received:", payload);
        resolve(payload);
      });
    });

// Export messing as use.
export { app, messaging };