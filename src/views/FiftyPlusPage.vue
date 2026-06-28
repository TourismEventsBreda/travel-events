<template>
  <!-- ===== 50+ Version — optimiert für Lesbarkeit & Barrierefreiheit ===== -->
  <div class="fiftyplus-page">
    <HeroSection
      bgImage="hero.jpg"
      :title="site.hero.title"
      :text="site.hero.text"
      :siteData="site"
    />

    <!-- ===== Überblend-Bereich: Hero → Destinationen ===== -->
    <section class="destinations-heading">
      <h2>Unsere Destinationen</h2>
    </section>

    <DestinationsSection
      :destinations="destinations"
    />

    <ExperienceCards
      :eyebrow="site.experiences.eyebrow"
      :title="site.experiences.title"
      :experiences="experiences"
    />

    <AppFooter :text="site.footer.text" />
  </div>
</template>

<script setup>
import site from '../data/site.json'
import experiences from '../data/experiences.json'
import destinations from '../data/destinations.json'
import HeroSection from '../components/HeroSection.vue'
import ExperienceCards from '../components/ExperienceCards.vue'
import DestinationsSection from '../components/DestinationsSection.vue'
import AppFooter from '../components/AppFooter.vue'
</script>
