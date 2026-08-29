<template>
  <section class="travel-cats">
    <p class="tc-eyebrow">{{ data.eyebrow }}</p>
    <h2>{{ data.title }}</h2>

    <div class="tc-grid">
      <article v-for="cat in data.categories" :key="cat.title" class="tc-card">
        <router-link v-if="cat.slug" :to="cat.slug" class="tc-link">
          <div class="tc-img-wrap">
            <img :src="cat.image" :alt="cat.title" />
          </div>
          <div class="tc-body">
            <h3>{{ cat.title }}</h3>
            <p>{{ cat.description }}</p>
          </div>
        </router-link>
        <template v-else>
          <div class="tc-img-wrap">
            <img :src="cat.image" :alt="cat.title" />
          </div>
          <div class="tc-body">
            <h3>{{ cat.title }}</h3>
            <p>{{ cat.description }}</p>
          </div>
        </template>
      </article>
    </div>
  </section>
</template>

<script setup>
defineProps({
  data: { type: Object, required: true }
})
</script>

<style scoped>
.travel-cats {
  background: var(--color-bg);
  text-align: center;
  padding: 20px 8% 100px;
}

.tc-eyebrow {
  font-size: 16px;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--color-accent);
  margin-bottom: 14px;
}

.travel-cats h2 {
  font-size: 42px;
  font-weight: 400;
  color: var(--color-text);
  margin-bottom: 50px;
}

.tc-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  max-width: var(--max-width);
  margin: 0 auto;
}

.tc-card {
  text-align: left;
  transition: transform 0.35s ease;
}

.tc-link {
  text-decoration: none;
  color: inherit;
  display: block;
}

.tc-card:hover {
  transform: translateY(-6px);
}

.tc-img-wrap {
  position: relative;
  overflow: hidden;
  border-radius: 4px;
  margin-bottom: 16px;
}

.tc-img-wrap img {
  width: 100%;
  height: 260px;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease, filter 0.5s ease;
}

.tc-card:hover .tc-img-wrap img {
  transform: scale(1.06);
  filter: brightness(0.7);
}

.tc-body h3 {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
  transition: color 0.3s;
}

.tc-card:hover .tc-body h3 {
  color: var(--color-accent);
}

.tc-body p {
  font-size: 15px;
  line-height: 1.55;
  color: rgba(255, 248, 232, 0.65);
}

@media (max-width: 900px) {
  .tc-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .travel-cats h2 {
    font-size: 30px;
  }
}

@media (max-width: 500px) {
  .tc-grid {
    grid-template-columns: 1fr;
  }
}
</style>
