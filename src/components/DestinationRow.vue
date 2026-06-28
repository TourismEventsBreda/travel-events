<template>
  <div
    class="destination"
    :style="{ backgroundImage: `url(${destination.bgImage})` }"
  >
    <div class="destination-text">
      <span class="dot"></span>
      <h2>{{ destination.name }}</h2>
      <p>{{ destination.description }}</p>
    </div>
    <div class="destination-slider">
      <article v-for="item in destination.items" :key="item.title">
        <h3>{{ item.title }}</h3>
        <img :src="item.image" :alt="item.title" />
      </article>
    </div>
  </div>
</template>

<script setup>
defineProps({
  destination: { type: Object, required: true }
})
</script>
