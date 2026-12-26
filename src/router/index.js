import { createRouter, createWebHistory } from 'vue-router';
import AppHome from '@/components/AppHome.vue';
import AppProducts from '@/components/AppProducts.vue';
import AppProduct from '../components/AppProduct.vue';
import AppService from '@/components/AppService.vue';
import AppCart from '@/components/AppCart.vue';
import AppPage404 from '../components/AppPage404.vue';

const routes = [
  { path: '/', name: 'home', component: AppHome },
  { path: '/products', name: 'products', component: AppProducts },
  { path: '/products/:id', name: 'product', component: AppProduct },
  { path: '/service', name: 'service', component: AppService },
  { path: '/cart', name: 'cart', component: AppCart },
  { path: '/:any(.*)', name: 'notfound', component: AppPage404 },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
