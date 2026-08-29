<template>
  <div
    :id="'region-' + destination.id"
    class="destination"
    :class="{ 'destination--last': isLast }"
    :style="{ backgroundImage: `url(${destination.bgImage})` }"
  >
    <div class="destination-text">
      <h2>{{ destination.name }}</h2>
      <p>{{ destination.description }}</p>
    </div>
    <div
      class="destination-slider-wrapper"
      :class="{ 'is-shifted': isShifted }"
    >
      <div class="destination-slider">
        <article
          v-for="(item, idx) in visibleItems"
          :key="item.title"
          class="dest-card"
          :class="{
            'dest-card--first': idx === 0,
            'dest-card--last': idx === visibleItems.length - 1
          }"
          @mouseenter="idx === visibleItems.length - 1 && onLastCardEnter()"
          @mouseleave="idx === visibleItems.length - 1 && onLastCardLeave()"
        >
          <router-link :to="`/destination/${item.slug}`" class="dest-card-link">
            <h3>{{ item.title }}</h3>
            <div class="dest-card-img-wrap">
              <img :src="item.image" :alt="item.title" />
              <div class="dest-card-overlay">
                <span class="dest-card-cta">Entdecken</span>
              </div>
            </div>
          </router-link>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  destination: { type: Object, required: true },
  isLast: { type: Boolean, default: false }
})

const offset = ref(0)
const isShifted = ref(false)

const visibleItems = computed(() => {
  const items = props.destination.items
  const len = items.length
  const start = ((offset.value % len) + len) % len
  const result = []
  for (let i = 0; i < Math.min(3, len); i++) {
    result.push(items[(start + i) % len])
  }
  return result
})

function onLastCardEnter() {
  isShifted.value = true
}

function onLastCardLeave() {
  isShifted.value = false
}
</script>
