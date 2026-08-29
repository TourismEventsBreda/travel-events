<template>
  <div class="detail-page">
    <!-- Hero mit integriertem Header -->
    <section class="detail-hero" :style="{ backgroundImage: `url(/${detail.image})` }">
      <div class="detail-hero-overlay"></div>
      <SiteNav :logo="site.logo" :langLabel="site.langLabel" />
      <div class="detail-hero-content">
        <router-link :to="regionLink" class="detail-region">{{ detail.region }}</router-link>
        <h1>{{ detail.title }}</h1>
      </div>
    </section>

    <!-- Inhalt -->
    <section class="detail-body detail-body-intro">
      <p class="detail-intro">{{ detail.intro }}</p>
    </section>

    <TravelCategories :data="detailCategories" />

    <section v-if="detail.description" class="detail-description">
      <div class="desc-layout" :class="{ 'has-image': detail.descriptionImage }">
        <div v-if="detail.descriptionImage" class="desc-image">
          <img :src="'/' + detail.descriptionImage" alt="Erlebe Breda" />
        </div>
        <div class="desc-text">
          <h2>Erlebe Breda</h2>
          <p v-for="(para, i) in detail.description" :key="i">{{ para }}</p>
        </div>
      </div>
    </section>

    <section class="detail-body">
      <div class="detail-grid">
        <div class="detail-highlights">
          <h2>Highlights</h2>
          <ul>
            <li v-for="h in detail.highlights" :key="h">{{ h }}</li>
          </ul>
        </div>
        <div class="detail-info">
          <div class="detail-box">
            <h3>Beste Reisezeit</h3>
            <p>{{ detail.bestTime }}</p>
          </div>
          <div class="detail-box">
            <h3>Unser Tipp</h3>
            <p>{{ detail.tip }}</p>
          </div>
        </div>
      </div>
    </section>

    <TravelCategories v-if="detail.combiCategories" :data="detailCombiCategories" />

    <AppFooter />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import site from '../data/site.json'
import details from '../data/destination-details.json'
import travelCategories from '../data/travel-categories.json'
import SiteNav from '../components/SiteNav.vue'
import TravelCategories from '../components/TravelCategories.vue'
import AppFooter from '../components/AppFooter.vue'

const route = useRoute()
const detail = computed(() => details[route.params.slug] || { title: 'Nicht gefunden' })
const regionId = computed(() => {
  const regionMap = { 'Europa': 'europa', 'Asien': 'asien', 'Ozeanien': 'ozeanien' }
  return regionMap[detail.value.region] || ''
})
const regionLink = computed(() => regionId.value ? { path: '/', query: { region: regionId.value } } : '/reiseziele')
const detailCategories = computed(() => {
  const d = detail.value
  if (d.categories && d.categories.length) {
    return { eyebrow: '', title: 'Unsere Reisen', categories: d.categories }
  }
  return travelCategories
})
const detailCombiCategories = computed(() => {
  const d = detail.value
  if (d.combiCategories && d.combiCategories.length) {
    return { eyebrow: '', title: 'Unsere Kombireisen', categories: d.combiCategories }
  }
  return null
})
</script>

<style scoped>
.detail-page {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-serif);
}

/* Hero */
.detail-hero {
  position: relative;
  height: 60vh;
  min-height: 400px;
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.detail-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0, 59, 47, 0.96) 0%,
    rgba(0, 0, 0, 0.25) 60%,
    rgba(0, 0, 0, 0.25) 100%
  );
}

.detail-hero-content {
  position: relative;
  z-index: 2;
  display: block;
  padding: 60px 90px;
  color: inherit;
}

.detail-region {
  display: inline-block;
  font-size: 19px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: 10px;
  text-decoration: none;
  transition: color 0.3s;
}
.detail-region:hover {
  color: #fff;
}

.detail-hero-content h1 {
  font-size: 56px;
  font-weight: 400;
  line-height: 1.1;
  max-width: 700px;
  color: #fff;
  transition: text-decoration-color 0.3s;
}

/* Body */
.detail-body {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 70px 90px;
}

.detail-intro {
  font-size: 22px;
  line-height: 1.6;
  margin-bottom: 0;
  max-width: 800px;
}

.detail-body-intro {
  padding-bottom: 20px;
}

.detail-description {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 20px 90px 40px;
}

.desc-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 50px;
  align-items: start;
}

.desc-layout.has-image {
  grid-template-columns: 380px 1fr;
}

.desc-image img {
  width: 100%;
  height: auto;
  border-radius: 2px;
  display: block;
}

.desc-text h2 {
  font-size: 28px;
  font-weight: 400;
  margin-bottom: 24px;
  color: var(--color-text);
}

.desc-text p {
  font-size: 17px;
  line-height: 1.7;
  color: rgba(255, 248, 232, 0.85);
  margin-bottom: 16px;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
}

.detail-highlights h2,
.detail-info h3 {
  font-size: 28px;
  font-weight: 400;
  margin-bottom: 24px;
  color: var(--color-text);
}

.detail-highlights ul {
  list-style: none;
  padding: 0;
}

.detail-highlights li {
  position: relative;
  padding: 12px 0 12px 24px;
  font-size: 17px;
  line-height: 1.5;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.detail-highlights li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 20px;
  width: 6px;
  height: 6px;
  background: var(--color-accent);
  border-radius: 50%;
}

.detail-box {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 30px;
  margin-bottom: 24px;
  border-radius: 2px;
}

.detail-box p {
  font-size: 16px;
  line-height: 1.6;
  color: rgba(255, 248, 232, 0.8);
}

@media (max-width: 768px) {
  .detail-hero-content {
    padding: 40px 25px;
  }
  .detail-hero-content h1 {
    font-size: 36px;
  }
  .detail-body {
    padding: 40px 25px;
  }
  .detail-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .detail-intro {
    font-size: 18px;
  }
}
</style>
