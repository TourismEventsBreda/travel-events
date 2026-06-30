<template>
  <div class="demo-page">
    <SiteNav :logo="site.logo" :langLabel="site.langLabel" />

    <!-- ===== NAV ===== -->
    <nav class="demo-nav">
      <router-link to="/" class="demo-back">← Zurück zur Home</router-link>
      <div class="demo-nav-links">
        <a href="#scroll-variants">Scroll-Varianten</a>
        <a href="#slideshows">Slideshows</a>
      </div>
    </nav>

    <!-- ================================================================== -->
    <!--  ABSCHNITT 1: SCROLL-VARIANTEN                                     -->
    <!-- ================================================================== -->
    <section id="scroll-variants" class="demo-section-header">
      <h2>📜 Scroll-Übergänge zwischen Bereichen</h2>
      <p>Verschiedene Arten, wie Bereiche beim Scrollen ineinander übergehen</p>
    </section>

    <!-- Variante A: CSS Scroll Snap -->
    <section class="demo-block">
      <h3>A — CSS Scroll Snap <span class="badge">reine CSS-Lösung</span></h3>
      <p>Die Bereiche rasten beim Scrollen automatisch ein – wie bei einer Präsentation.</p>
      <div class="snap-container">
        <div class="snap-panel" style="background: linear-gradient(135deg, #1a3a2a, #2d5a3d);">
          <span class="snap-label">Bereich 1</span>
          <p>Scrollen Sie nach unten …</p>
        </div>
        <div class="snap-panel" style="background: linear-gradient(135deg, #2d5a3d, #4a7a5d);">
          <span class="snap-label">Bereich 2</span>
          <p>… die Bereiche rasten ein ✨</p>
        </div>
        <div class="snap-panel" style="background: linear-gradient(135deg, #4a7a5d, #6a9a7d);">
          <span class="snap-label">Bereich 3</span>
          <p>Ideal für Storytelling</p>
        </div>
      </div>
    </section>

    <!-- Variante B: Fade + Reveal beim Scrollen -->
    <section class="demo-block">
      <h3>B — Fade-In beim Scrollen <span class="badge">Intersection Observer</span></h3>
      <p>Bereiche erscheinen sanft, sobald sie ins Viewport kommen.</p>
      <div class="fade-scroll-area">
        <div ref="fadePanels" class="fade-panel" v-for="i in 3" :key="'f'+i"
          :style="{ background: fadeColors[i-1] }">
          <span class="fade-number">0{{ i }}</span>
          <h4>{{ ['Empfangen','Erkunden','Erleben'][i-1] }}</h4>
          <p>{{ ['Ein neuer Bereich taucht auf …','Sanft eingeblendet beim Scrollen.','Der Inhalt wird sichtbar.'][i-1] }}</p>
        </div>
      </div>
    </section>

    <!-- Variante C: Parallax -->
    <section class="demo-block">
      <h3>C — Parallax-Effekt <span class="badge">Hintergrund bewegt sich langsamer</span></h3>
      <p>Das Hintergrundbild scrollt mit einer anderen Geschwindigkeit als der Vordergrund.</p>
      <div class="parallax-container">
        <div
          class="parallax-panel"
          :style="{ backgroundImage: `url(${destinations[0].bgImage})` }"
        >
          <div class="parallax-content">
            <h4>{{ destinations[0].name }}</h4>
            <p>{{ destinations[0].description }}</p>
          </div>
        </div>
        <div
          class="parallax-panel"
          :style="{ backgroundImage: `url(${destinations[1].bgImage})` }"
        >
          <div class="parallax-content">
            <h4>{{ destinations[1].name }}</h4>
            <p>{{ destinations[1].description }}</p>
          </div>
        </div>
      </div>
    </section>


    <!-- ================================================================== -->
    <!--  ABSCHNITT 2: BILDER-SLIDESHOWS                                   -->
    <!-- ================================================================== -->
    <section id="slideshows" class="demo-section-header">
      <h2>🖼️ Bilder-Slideshow-Varianten</h2>
      <p>Getestet mit den Bildern aus Europa, Asien &amp; Ozeanien</p>
    </section>

    <!-- Variante 1: Klassischer Carousel -->
    <section class="demo-block">
      <h3>1 — Klassischer Carousel <span class="badge">Prev/Next + Dots</span></h3>
      <div class="carousel" v-for="dest in destinations" :key="'c1-'+dest.id">
        <h4>{{ dest.name }}</h4>
        <div class="carousel-stage">
          <button class="carousel-btn prev" @click="prevSlide(dest.id)">‹</button>
          <div class="carousel-track">
            <img
              v-for="(img, idx) in dest.items"
              :key="img.image"
              :src="img.image"
              :alt="img.title"
              :class="{ active: carouselIndex[dest.id] === idx }"
            />
          </div>
          <button class="carousel-btn next" @click="nextSlide(dest.id)">›</button>
        </div>
        <div class="carousel-dots">
          <span
            v-for="(img, idx) in dest.items"
            :key="'dot'+img.image"
            :class="{ active: carouselIndex[dest.id] === idx }"
            @click="carouselIndex[dest.id] = idx"
          ></span>
        </div>
        <p class="carousel-caption">{{ dest.items[carouselIndex[dest.id]].title }}</p>
      </div>
    </section>

    <!-- Variante 2: Auto-Fade Slideshow -->
    <section class="demo-block">
      <h3>2 — Auto-Fade Slideshow <span class="badge">Automatischer Crossfade</span></h3>
      <div class="fade-slideshow" v-for="dest in destinations" :key="'c2-'+dest.id">
        <h4>{{ dest.name }}</h4>
        <div class="fade-stage">
          <img
            v-for="(img, idx) in dest.items"
            :key="img.image"
            :src="img.image"
            :alt="img.title"
            :class="{ visible: fadeActive[dest.id] === idx }"
          />
          <div class="fade-progress">
            <span
              v-for="(img, idx) in dest.items"
              :key="'fp'+img.image"
              class="fade-bar"
              :class="{ active: fadeActive[dest.id] === idx }"
            ></span>
          </div>
        </div>
      </div>
    </section>

    <!-- Variante 3: 3D Coverflow -->
    <section class="demo-block">
      <h3>3 — 3D Coverflow <span class="badge">Perspektivischer 3D-Effekt</span></h3>
      <div class="coverflow" v-for="dest in destinations" :key="'c3-'+dest.id">
        <h4>{{ dest.name }}</h4>
        <div class="coverflow-stage">
          <img
            v-for="(img, idx) in dest.items"
            :key="img.image"
            :src="img.image"
            :alt="img.title"
            :class="coverflowClass(dest.id, idx)"
            @click="coverflowActive[dest.id] = idx"
          />
        </div>
      </div>
    </section>

    <!-- Variante 4: Filmstreifen (Auto-Scroll) -->
    <section class="demo-block">
      <h3>4 — Auto-Scroll Filmstreifen <span class="badge">Endlos horizontal</span></h3>
      <div class="filmstrip" v-for="dest in destinations" :key="'c4-'+dest.id">
        <h4>{{ dest.name }}</h4>
        <div class="filmstrip-track">
          <div class="filmstrip-inner">
            <img
              v-for="img in dest.items"
              :key="'a'+img.image"
              :src="img.image"
              :alt="img.title"
            />
            <!-- Duplikate für nahtlosen Loop -->
            <img
              v-for="img in dest.items"
              :key="'b'+img.image"
              :src="img.image"
              :alt="img.title"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Variante 5: Ken Burns Zoom-Effekt -->
    <section class="demo-block">
      <h3>5 — Ken Burns Effekt <span class="badge">Langsamer Zoom &amp; Pan</span></h3>
      <div class="kenburns-grid">
        <div
          class="kenburns-card"
          v-for="dest in destinations"
          :key="'kb-'+dest.id"
        >
          <div
            class="kenburns-image"
            :style="{ backgroundImage: `url(${dest.items[0].image})` }"
          ></div>
          <span>{{ dest.name }}</span>
        </div>
      </div>
    </section>

    <!-- Variante 6: Thumbnail-Leiste + Großbild -->
    <section class="demo-block">
      <h3>6 — Thumbnail-Leiste + Preview <span class="badge">Galerie mit Vorschau</span></h3>
      <div class="gallery" v-for="dest in destinations" :key="'c6-'+dest.id">
        <h4>{{ dest.name }}</h4>
        <div class="gallery-preview">
          <img :src="dest.items[galleryActive[dest.id] || 0].image" :alt="dest.name" />
        </div>
        <div class="gallery-thumbs">
          <img
            v-for="(img, idx) in dest.items"
            :key="img.image"
            :src="img.image"
            :alt="img.title"
            :class="{ active: (galleryActive[dest.id] || 0) === idx }"
            @click="galleryActive[dest.id] = idx"
          />
        </div>
      </div>
    </section>

    <footer class="demo-footer">
      <router-link to="/">← Zurück zur Hauptseite</router-link>
    </footer>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import site from '../data/site.json'
import destinations from '../data/destinations.json'
import SiteNav from '../components/SiteNav.vue'

// ── Carousel State ──
const carouselIndex = reactive({})
destinations.forEach(d => { carouselIndex[d.id] = 0 })
function prevSlide(id) {
  const dest = destinations.find(d => d.id === id)
  carouselIndex[id] = (carouselIndex[id] - 1 + dest.items.length) % dest.items.length
}
function nextSlide(id) {
  const dest = destinations.find(d => d.id === id)
  carouselIndex[id] = (carouselIndex[id] + 1) % dest.items.length
}

// ── Fade Slideshow State ──
const fadeActive = reactive({})
const fadeTimers = {}
destinations.forEach(d => { fadeActive[d.id] = 0 })
function startFade(dest) {
  fadeTimers[dest.id] = setInterval(() => {
    fadeActive[dest.id] = (fadeActive[dest.id] + 1) % dest.items.length
  }, 3000)
}
onMounted(() => destinations.forEach(startFade))
onUnmounted(() => Object.values(fadeTimers).forEach(clearInterval))

// ── Coverflow State ──
const coverflowActive = reactive({})
destinations.forEach(d => { coverflowActive[d.id] = 0 })
function coverflowClass(destId, idx) {
  const active = coverflowActive[destId]
  const len = destinations.find(d => d.id === destId).items.length
  const diff = (idx - active + len) % len
  if (diff === 0) return 'cf-center'
  if (diff === 1 || diff === -(len - 1)) return 'cf-right'
  return 'cf-left'
}

// ── Gallery State ──
const galleryActive = reactive({})

// ── Fade Panel Colors ──
const fadeColors = [
  'linear-gradient(135deg, #1a3a2a, #2d5a3d)',
  'linear-gradient(135deg, #2d5a3d, #4a7a5d)',
  'linear-gradient(135deg, #4a7a5d, #6a9a7d)'
]

// ── Fade-on-Scroll Observer ──
const fadePanels = ref(null)
onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed')
      }
    })
  }, { threshold: 0.3 })
  document.querySelectorAll('.fade-panel').forEach(el => observer.observe(el))
})
</script>
