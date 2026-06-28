<template>
  <section
    class="hero"
    :style="{ backgroundImage: `linear-gradient(rgba(0,0,0,.22), rgba(0,0,0,.22)), url(${bgImage})` }"
  >
    <SiteNav :logo="siteData.logo" :langLabel="siteData.langLabel" />
    <div class="hero-content">
      <h1>{{ title }}</h1>
      <p>{{ text }}</p>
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
