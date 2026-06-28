<template>
  <article class="card">
    <div
      class="card-image"
      :style="{ backgroundImage: `url(${image})` }"
    >
      <h3 v-if="Array.isArray(title)">
        <span v-for="(line, i) in title" :key="i">{{ line }}<br v-if="i < title.length - 1" /></span>
      </h3>
      <h3 v-else>{{ title }}</h3>
    </div>
    <div class="card-body">
      <p>{{ description }}</p>
      <router-link v-if="isInternal(link)" :to="link">Mehr lesen</router-link>
      <a v-else :href="link">Mehr lesen</a>
    </div>
  </article>
</template>

<script setup>
defineProps({
  title: { type: [String, Array], required: true },
  image: { type: String, required: true },
  description: { type: String, required: true },
  link: { type: String, default: '#' }
})

function isInternal(link) {
  return link && link.startsWith('/')
}
</script>
