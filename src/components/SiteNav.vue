<template>
  <header class="nav">
    <div class="logo">
      <span v-for="line in logo" :key="line">{{ line }}<br /></span>
    </div>
    <div class="lang">{{ langLabel }}</div>
  </header>
</template>

<script setup>
defineProps({
  logo: { type: Array, required: true },
  langLabel: { type: String, required: true }
})
</script>
