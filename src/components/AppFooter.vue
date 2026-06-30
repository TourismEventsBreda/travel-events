<template>
  <footer class="app-footer">
    <p>{{ text }}</p>
    <nav class="footer-links">
      <router-link to="/reisebueros">Für Reisebüros</router-link>
      <router-link to="/impressum">Impressum</router-link>
    </nav>
  </footer>
</template>

<script setup>
defineProps({
  text: { type: String, required: true }
})
</script>
