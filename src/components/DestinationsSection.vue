<template>
  <div class="destinations-wrapper">
    <div class="destinations-heading-sticky">
      <h2>Unsere Destinationen</h2>
    </div>
    <section class="destinations">
      <DestinationRow
        v-for="dest in destinations"
        :key="dest.id"
        :destination="dest"
        :isLast="dest === destinations[destinations.length - 1]"
      />
    </section>
  </div>
</template>

<script setup>
import DestinationRow from './DestinationRow.vue'

defineProps({
  destinations: { type: Array, required: true }
})
</script>
