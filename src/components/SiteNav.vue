<template>
  <header class="nav">
    <router-link to="/" class="logo-link" aria-label="Zur Startseite">
      <div class="logo">
        <span v-for="line in logo" :key="line">{{ line }}<br /></span>
      </div>
    </router-link>
    <div class="lang">{{ langLabel }}</div>
  </header>
</template>

<script setup>
defineProps({
  logo: { type: Array, required: true },
  langLabel: { type: String, required: true }
})
</script>
