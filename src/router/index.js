import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import FITPage from '../views/FITPage.vue'
import ScrollDemoPage from '../views/ScrollDemoPage.vue'
import FiftyPlusPage from '../views/FiftyPlusPage.vue'

const routes = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/fit', name: 'fit', component: FITPage },
  { path: '/demo', name: 'demo', component: ScrollDemoPage },
  { path: '/50plus', name: '50plus', component: FiftyPlusPage }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
