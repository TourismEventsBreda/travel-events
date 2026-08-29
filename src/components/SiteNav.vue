<template>
  <header class="nav">
    <router-link to="/" class="logo-link" aria-label="Zur Startseite">
      <div class="logo">
        <span v-for="line in logo" :key="line">{{ line }}<br /></span>
      </div>
    </router-link>
    <div class="nav-right">
      <div class="nav-langs">
        <span class="nav-lang" :class="{ active: activeLang === 'EN' }" @click="activeLang = 'EN'">EN</span>
        <span class="nav-lang-sep">/</span>
        <span class="nav-lang" :class="{ active: activeLang === 'DE' }" @click="activeLang = 'DE'">DE</span>
        <span class="nav-lang-sep">/</span>
        <span class="nav-lang" :class="{ active: activeLang === 'NL' }" @click="activeLang = 'NL'">NL</span>
      </div>
      <div class="nav-menu" ref="menuRef">
        <button class="nav-toggle" @click="open = !open" :aria-expanded="open">
          <span>Menü</span>
          <span class="nav-arrow" :class="{ open }">&#9662;</span>
        </button>
        <nav v-show="open" class="nav-dropdown" @click="open = false">
          <router-link to="/ueber-uns">Über uns</router-link>
          <router-link to="/kontakt">Kontakt</router-link>
          <router-link to="/reiseziele">Reiseziele</router-link>
          <router-link to="/reisekategorien">Reisekategorien</router-link>
          <router-link to="/faq">Ihre Fragen</router-link>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

defineProps({
  logo: { type: Array, required: true },
  langLabel: { type: String, required: true }
})

const open = ref(false)
const activeLang = ref('DE')
const menuRef = ref(null)

function closeOnClickOutside(e) {
  if (menuRef.value && !menuRef.value.contains(e.target)) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('click', closeOnClickOutside))
onUnmounted(() => document.removeEventListener('click', closeOnClickOutside))
</script>
