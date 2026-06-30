<template>
  <section class="cta">
    <div class="cta-bg" :style="{ backgroundImage: `url(${bgImage})` }"></div>
    <div class="cta-overlay"></div>
    <div class="cta-content">
      <h2>Bereit für ein unvergessliches Reiseerlebnis?</h2>
      <p>Tourismus Events Breda macht Außergewöhnliches möglich – wir setzen deine Vision in die Tat um.</p>
      <a href="#" class="cta-button">Kontakt</a>
    </div>
  </section>
</template>

<script setup>
defineProps({
  bgImage: { type: String, default: 'cta-beach.jpg' }
})
</script>

<style scoped>
.cta {
  position: relative;
  min-height: 520px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.cta-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  z-index: 0;
}

.cta-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 30, 20, 0.60);
  z-index: 1;
}

.cta-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 60px 30px;
  max-width: 800px;
}

.cta-content h2 {
  font-size: 48px;
  font-weight: 400;
  color: #fff;
  margin-bottom: 20px;
  line-height: 1.2;
}

.cta-content p {
  font-size: 19px;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.6;
  margin-bottom: 36px;
}

.cta-button {
  display: inline-block;
  color: #fff;
  font-size: 17px;
  font-weight: bold;
  letter-spacing: 0.08em;
  border: 2px solid #fff;
  padding: 14px 44px;
  border-radius: 2px;
  text-decoration: none;
  transition: background 0.3s ease, color 0.3s ease;
}

.cta-button:hover {
  background: #fff;
  color: #003b2f;
}

@media (max-width: 768px) {
  .cta {
    min-height: 420px;
  }
  .cta-content h2 {
    font-size: 32px;
  }
  .cta-content p {
    font-size: 16px;
  }
}
</style>
