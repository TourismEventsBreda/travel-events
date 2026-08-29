<template>
  <div>
    <HeroSection
      bgImage="hero.jpg"
      :title="site.hero.title"
      :text="site.hero.text"
      :siteData="site"
    />

    <DestinationsSection
      :destinations="destinations"
    />

    <CTASection bgImage="cta-beach.jpg" />

    <ExperienceCards
      :eyebrow="site.experiences.eyebrow"
      :title="site.experiences.title"
      :experiences="experiences"
    />

    <ProcessSection
      :data="process"
    />

    <TravelCategories :data="travelCategories" />

    <AppFooter />
  </div>
</template>

<script setup>
import { onMounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import site from '../data/site.json'
import experiences from '../data/experiences.json'
import destinations from '../data/destinations.json'
import process from '../data/process.json'
import newsletter from '../data/newsletter.json'
import travelCategories from '../data/travel-categories.json'
import HeroSection from '../components/HeroSection.vue'
import ExperienceCards from '../components/ExperienceCards.vue'
import DestinationsSection from '../components/DestinationsSection.vue'
import ProcessSection from '../components/ProcessSection.vue'
import CTASection from '../components/CTASection.vue'
import NewsletterSection from '../components/NewsletterSection.vue'
import TravelCategories from '../components/TravelCategories.vue'
import AppFooter from '../components/AppFooter.vue'

const route = useRoute()
onMounted(() => {
  const region = route.query.region
  if (region) {
    nextTick(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById('region-' + region)
        if (el) {
          el.scrollIntoView({ behavior: 'instant', block: 'center' })
        }
      })
    })
  }
})
</script>
