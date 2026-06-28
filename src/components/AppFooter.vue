<template>
  <footer class="app-footer">
    <p>{{ text }}</p>
  </footer>
</template>

<script setup>
defineProps({
  text: { type: String, required: true }
})
</script>
