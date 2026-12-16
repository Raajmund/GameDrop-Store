import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CatalogView from '@/views/CatalogView.vue'
import GameDetailView from '@/views/GameDetailView.vue'
import CartView from '@/views/CartView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/catalog', name: 'catalog', component: CatalogView },
    { path: '/game/:id', name: 'game-detail', component: GameDetailView, props: true },
    { path: '/cart', name: 'cart', component: CartView }
  ]
})

export default router