<template>
  <section class="process">
    <p class="process-eyebrow">{{ data.eyebrow }}</p>
    <h2>{{ data.title }}</h2>
    <div class="process-cards">
      <div
        v-for="card in data.cards"
        :key="card.id"
        class="process-card"
      >
        <h3>{{ card.title }}</h3>
        <p>{{ card.description }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  data: { type: Object, required: true }
})
</script>
