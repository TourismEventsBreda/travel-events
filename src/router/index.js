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
import ReisekategorienPage from '../views/ReisekategorienPage.vue'
import KoenigstagPage from '../views/KoenigstagPage.vue'
import JazzFestivalPage from '../views/JazzFestivalPage.vue'
import NACPage from '../views/NACPage.vue'
import WochenendtripPage from '../views/WochenendtripPage.vue'
import PhongNhaHangSonDoongPage from '../views/PhongNhaHangSonDoongPage.vue'
import PhongNhaParadiseCavePage from '../views/PhongNhaParadiseCavePage.vue'
import PhongNhaDarkCavePage from '../views/PhongNhaDarkCavePage.vue'
import PhongNhaRundreisePage from '../views/PhongNhaRundreisePage.vue'
import KyotoTempelTourPage from '../views/KyotoTempelTourPage.vue'
import KyotoTeezeremoniePage from '../views/KyotoTeezeremoniePage.vue'
import KyotoGeishaAbendPage from '../views/KyotoGeishaAbendPage.vue'
import KyotoRundreisePage from '../views/KyotoRundreisePage.vue'
import FiordlandMilfordSoundPage from '../views/FiordlandMilfordSoundPage.vue'
import FiordlandKeplerTrackPage from '../views/FiordlandKeplerTrackPage.vue'
import FiordlandGlowwormCavesPage from '../views/FiordlandGlowwormCavesPage.vue'
import FiordlandRundreisePage from '../views/FiordlandRundreisePage.vue'
import NeuseelandNordinselPage from '../views/NeuseelandNordinselPage.vue'
import NeuseelandSuedinselPage from '../views/NeuseelandSuedinselPage.vue'
import NeuseelandGletscherPage from '../views/NeuseelandGletscherPage.vue'
import NeuseelandKomplettPage from '../views/NeuseelandKomplettPage.vue'
import BarrierReefWhitsundaysPage from '../views/BarrierReefWhitsundaysPage.vue'
import BarrierReefHeartReefPage from '../views/BarrierReefHeartReefPage.vue'
import BarrierReefTauchSafariPage from '../views/BarrierReefTauchSafariPage.vue'
import BarrierReefRundreisePage from '../views/BarrierReefRundreisePage.vue'
import HotelNassauPage from '../views/HotelNassauPage.vue'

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
  { path: '/kontakt', name: 'kontakt', component: KontaktPage },
  { path: '/reisekategorien', name: 'reisekategorien', component: ReisekategorienPage },
  { path: '/breda/koenigstag', name: 'breda-koenigstag', component: KoenigstagPage },
  { path: '/breda/jazz-festival', name: 'breda-jazz', component: JazzFestivalPage },
  { path: '/breda/nac', name: 'breda-nac', component: NACPage },
  { path: '/breda/wochenendtrip', name: 'breda-wochenende', component: WochenendtripPage },
  { path: '/sumatra/orang-utan-trekking', name: 'sumatra-orangutan', component: PhongNhaHangSonDoongPage },
  { path: '/sumatra/lake-toba', name: 'sumatra-toba', component: PhongNhaParadiseCavePage },
  { path: '/sumatra/vulkan-bromo', name: 'sumatra-bromo', component: PhongNhaDarkCavePage },
  { path: '/sumatra/rundreise', name: 'sumatra-rundreise', component: PhongNhaRundreisePage },
  { path: '/phong-nha/hang-son-doong', name: 'phongnha-sondoong', component: PhongNhaHangSonDoongPage },
  { path: '/phong-nha/paradise-cave', name: 'phongnha-paradise', component: PhongNhaParadiseCavePage },
  { path: '/phong-nha/dark-cave', name: 'phongnha-darkcave', component: PhongNhaDarkCavePage },
  { path: '/phong-nha/rundreise', name: 'phongnha-rundreise', component: PhongNhaRundreisePage },
  { path: '/kyoto/tempel-tour', name: 'kyoto-tempel', component: KyotoTempelTourPage },
  { path: '/kyoto/teezeremonie', name: 'kyoto-tee', component: KyotoTeezeremoniePage },
  { path: '/kyoto/geisha-abend', name: 'kyoto-geisha', component: KyotoGeishaAbendPage },
  { path: '/kyoto/rundreise', name: 'kyoto-rundreise', component: KyotoRundreisePage },
  { path: '/fiordland/milford-sound', name: 'fiordland-milford', component: FiordlandMilfordSoundPage },
  { path: '/fiordland/kepler-track', name: 'fiordland-kepler', component: FiordlandKeplerTrackPage },
  { path: '/fiordland/glowworm-caves', name: 'fiordland-glowworm', component: FiordlandGlowwormCavesPage },
  { path: '/fiordland/rundreise', name: 'fiordland-rundreise', component: FiordlandRundreisePage },
  { path: '/neuseeland/nordinsel', name: 'neuseeland-nord', component: NeuseelandNordinselPage },
  { path: '/neuseeland/suedinsel', name: 'neuseeland-sued', component: NeuseelandSuedinselPage },
  { path: '/neuseeland/gletscher', name: 'neuseeland-gletscher', component: NeuseelandGletscherPage },
  { path: '/neuseeland/komplett', name: 'neuseeland-komplett', component: NeuseelandKomplettPage },
  { path: '/barrier-reef/whitsundays', name: 'reef-whitsundays', component: BarrierReefWhitsundaysPage },
  { path: '/barrier-reef/heart-reef', name: 'reef-heart', component: BarrierReefHeartReefPage },
  { path: '/barrier-reef/tauch-safari', name: 'reef-tauch', component: BarrierReefTauchSafariPage },
  { path: '/barrier-reef/rundreise', name: 'reef-rundreise', component: BarrierReefRundreisePage },
  { path: '/breda/hotel-nassau', name: 'breda-hotel-nassau', component: HotelNassauPage }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to) {
    if (to.query.region) return false
    return { top: 0, behavior: 'instant' }
  }
})

export default router
