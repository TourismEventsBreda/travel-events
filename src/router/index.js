import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import FITPage from '../views/FITPage.vue'
import ScrollDemoPage from '../views/ScrollDemoPage.vue'
import FiftyPlusPage from '../views/FiftyPlusPage.vue'
import DestinationDetailPage from '../views/DestinationDetailPage.vue'
import ImpressumPage from '../views/ImpressumPage.vue'
import TravelAgentPage from '../views/TravelAgentPage.vue'

const routes = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/fit', name: 'fit', component: FITPage },
  { path: '/demo', name: 'demo', component: ScrollDemoPage },
  { path: '/50plus', name: '50plus', component: FiftyPlusPage },
  { path: '/destination/:slug', name: 'destination-detail', component: DestinationDetailPage },
  { path: '/impressum', name: 'impressum', component: ImpressumPage },
  { path: '/reisebueros', name: 'travel-agent', component: TravelAgentPage }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'instant' }
  }
})

export default router
