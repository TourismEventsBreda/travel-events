<template>
  <div class="legal-page">
    <SiteNav :logo="site.logo" :langLabel="site.langLabel" />
    <div class="legal-hero">
      <router-link to="/" class="legal-back">&larr; Zurück zur Startseite</router-link>
      <h1>Reisekategorien</h1>
    </div>
    <section class="legal-body">
      <div class="legal-block">
        <h2>Wie mögen Sie Ihre Reise am liebsten?</h2>
        <p>Finden Sie die passende Reisekategorie für Ihr nächstes Abenteuer.</p>
      </div>
      <div class="legal-block" v-for="cat in data.categories" :key="cat.title">
        <h2>{{ cat.title }}</h2>
        <p>{{ cat.description }}</p>
      </div>
      <router-link to="/" class="legal-back" style="margin-top:20px;">&larr; Zurück zur Startseite</router-link>
    </section>
    <AppFooter />
  </div>
</template>

<script setup>
import site from '../data/site.json'
import data from '../data/travel-categories.json'
import SiteNav from '../components/SiteNav.vue'
import AppFooter from '../components/AppFooter.vue'
</script>
