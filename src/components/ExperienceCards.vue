<template>
  <section class="experiences">
    <p class="eyebrow">{{ eyebrow }}</p>
    <h2>{{ title }}</h2>
    <div class="cards">
      <ExperienceCard
        v-for="exp in experiences"
        :key="exp.id"
        v-bind="exp"
      />
    </div>
  </section>
</template>

<script setup>
import ExperienceCard from './ExperienceCard.vue'

defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  experiences: { type: Array, required: true }
})
</script>
