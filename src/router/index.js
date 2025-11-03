// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';
import HomeComponent from '../components/HomeComponent.vue';
import About from '../components/AboutComponent.vue';
import LoginComponent from '@/components/LoginComponent.vue';
import DetailComponent from '@/components/DetailComponent.vue';

const routes = [
  {
    path: '/login',
    name: '/Login',
    component: LoginComponent
  },
  {
    path: '/index',
    name: 'index',
    component: HomeComponent
  },
  {
    path: '/home',
    name: 'home',
    component: HomeComponent
  },
  {
    path: '/google-youtube-live-callback',
    name: 'Home',
    component: HomeComponent
  },
  {
    path: '/detail',
    name: 'Detail',
    component: DetailComponent
  },
];

  
const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;