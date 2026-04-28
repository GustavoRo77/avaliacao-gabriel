import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import Login from '../views/Login.vue';

const routes: Array<RouteRecordRaw> = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'Login', component: Login },
  { path: '/cadastro', name: 'Cadastro', component: () => import('../views/Cadastro.vue') },
  { path: '/recuperar-senha', name: 'RecuperarSenha', component: () => import('../views/RecuperarSenha.vue') },
  { path: '/home', name: 'Home', component: () => import('../views/Home.vue') },
  { path: '/detalhes/:id', name: 'Detalhes', component: () => import('../views/Detalhes.vue') }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;