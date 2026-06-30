<template>
  <section class="destinations">
    <DestinationRow
      v-for="dest in destinations"
      :key="dest.id"
      :destination="dest"
      :isLast="dest === destinations[destinations.length - 1]"
    />
  </section>
</template>

<script setup>
import DestinationRow from './DestinationRow.vue'

defineProps({
  destinations: { type: Array, required: true }
})
</script>
