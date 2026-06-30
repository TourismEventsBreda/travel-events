import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import FITPage from '../views/FITPage.vue'
import ScrollDemoPage from '../views/ScrollDemoPage.vue'
import FiftyPlusPage from '../views/FiftyPlusPage.vue'
import DestinationDetailPage from '../views/DestinationDetailPage.vue'
import ImpressumPage from '../views/ImpressumPage.vue'
import TravelAgentPage from '../views/TravelAgentPage.vue'
import CookiePage from '../views/CookiePage.vue'
import CookieEinstellungenPage from '../views/CookieEinstellungenPage.vue'
import DatenschutzPage from '../views/DatenschutzPage.vue'
import NutzungsbedingungenPage from '../views/NutzungsbedingungenPage.vue'
import AGBPage from '../views/AGBPage.vue'
import UeberUnsPage from '../views/UeberUnsPage.vue'
import ReisezielePage from '../views/ReisezielePage.vue'
import FAQPage from '../views/FAQPage.vue'
import KontaktPage from '../views/KontaktPage.vue'

const routes = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/fit', name: 'fit', component: FITPage },
  { path: '/demo', name: 'demo', component: ScrollDemoPage },
  { path: '/50plus', name: '50plus', component: FiftyPlusPage },
  { path: '/destination/:slug', name: 'destination-detail', component: DestinationDetailPage },
  { path: '/impressum', name: 'impressum', component: ImpressumPage },
  { path: '/reisebueros', name: 'travel-agent', component: TravelAgentPage },
  { path: '/cookie-hinweis', name: 'cookie', component: CookiePage },
  { path: '/cookie-einstellungen', name: 'cookie-einstellungen', component: CookieEinstellungenPage },
  { path: '/datenschutz', name: 'datenschutz', component: DatenschutzPage },
  { path: '/nutzungsbedingungen', name: 'nutzungsbedingungen', component: NutzungsbedingungenPage },
  { path: '/agb', name: 'agb', component: AGBPage },
  { path: '/ueber-uns', name: 'ueber-uns', component: UeberUnsPage },
  { path: '/reiseziele', name: 'reiseziele', component: ReisezielePage },
  { path: '/faq', name: 'faq', component: FAQPage },
  { path: '/kontakt', name: 'kontakt', component: KontaktPage }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'instant' }
  }
})

export default router
