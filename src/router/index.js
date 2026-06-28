import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import FITPage from '../views/FITPage.vue'

const routes = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/fit', name: 'fit', component: FITPage }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
