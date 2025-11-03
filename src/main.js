import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import vue3GoogleLogin from "vue3-google-login";
 
import VueSocketIO from 'vue-3-socket.io'; // Vue 3 compatible plugin
import SocketIO from 'socket.io-client';
const app = createApp(App);

app.use(vue3GoogleLogin, {
  clientId: "700655533346-4jfdt5aeeja8lpcsrkcd241vofef51s2.apps.googleusercontent.com",
});
app.use(new VueSocketIO({
    debug: true,
    connection: SocketIO("http://127.0.0.1:3000"),
    options: {
        path: "/socket.io"
    }
}));
app.use(router);
app.mount('#app');
 	

	
