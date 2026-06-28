<template>
  <!-- ===== Bereich: Hero (Hintergrundbild + alle Inhalte darauf) ===== -->
  <section class="hero-area">
    <div
      class="hero-bg"
      :style="{ backgroundImage: `url(${bgImage})` }"
    ></div>
    <div class="hero-overlay"></div>
    <div class="hero-foreground">
      <SiteNav :logo="siteData.logo" :langLabel="siteData.langLabel" />
      <div class="hero-text">
        <h1>{{ title }}</h1>
        <p>{{ text }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import SiteNav from './SiteNav.vue'

defineProps({
  bgImage: { type: String, default: 'hero.jpg' },
  title: { type: String, required: true },
  text: { type: String, required: true },
  siteData: { type: Object, required: true }
})
</script>
