<template>
  <div class="detail-page">
    <section class="detail-hero" :style="{ backgroundImage: `url(/hotel-breda.jpg)` }">
      <div class="detail-hero-overlay"></div>
      <SiteNav :logo="site.logo" :langLabel="site.langLabel" />
      <div class="detail-hero-content">
        <router-link to="/destination/breda-niederlande" class="detail-region">Breda, Niederlande</router-link>
        <h1>Hotel Nassau Breda</h1>
      </div>
      <div class="detail-hero-cta">
        <span class="detail-price">★★★★</span>
        <a href="/#/kontakt" class="detail-book-btn">Jetzt buchen</a>
      </div>
    </section>

    <section class="detail-body">
      <p class="detail-intro">Das Hotel Nassau Breda – ein historisches Luxushotel im Herzen der Oranierstadt. Nur wenige Schritte vom Grote Markt entfernt, verbindet es königliches Erbe mit modernem Komfort im Boutique-Stil.</p>
      <div class="detail-grid">
        <div class="detail-highlights">
          <h2>Hotel-Highlights</h2>
          <ul>
            <li>95 stilvoll eingerichtete Zimmer und Suiten mit Stadt- oder Innenhofblick</li>
            <li>Gourmetrestaurant „Lokaal" mit regionaler Küche und Sterne-Niveau</li>
            <li>Wellness-Bereich mit Sauna, Dampfbad und Ruheraum</li>
            <li>Historischer Festsaal aus dem 18. Jahrhundert für besondere Anlässe</li>
          </ul>
        </div>
        <div class="detail-info">
          <div class="detail-box">
            <h3>Lage</h3>
            <p>Zentrale Altstadtlage – 3 Min. zum Grote Markt, 5 Min. zum Begijnhof, 10 Min. zum Hauptbahnhof.</p>
          </div>
          <div class="detail-box">
            <h3>Unser Tipp</h3>
            <p>Buchen Sie ein Zimmer mit Blick auf den begrünten Innenhof – eine Oase der Ruhe mitten in der Stadt.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="hotel-gallery">
      <h2>Impressionen</h2>
      <div class="gallery-grid">
        <div class="gallery-item" :style="{ backgroundImage: `url(/hotel-breda.jpg)` }"></div>
        <div class="gallery-item" :style="{ backgroundImage: `url(/hotel-breda.jpg)` }"></div>
        <div class="gallery-item" :style="{ backgroundImage: `url(/hotel-breda.jpg)` }"></div>
        <div class="gallery-item" :style="{ backgroundImage: `url(/hotel-breda.jpg)` }"></div>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup>
import site from '../data/site.json'
import SiteNav from '../components/SiteNav.vue'
import AppFooter from '../components/AppFooter.vue'
</script>

<style scoped>
@import '../styles/_legal.css';
.detail-page { background: var(--color-bg); color: var(--color-text); font-family: var(--font-serif); }
.detail-hero { position: relative; height: 60vh; min-height: 400px; background-size: cover; background-position: center; display: flex; flex-direction: column; justify-content: space-between; }
.detail-hero-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0, 59, 47, 0.96) 0%, rgba(0, 0, 0, 0.25) 60%, rgba(0, 0, 0, 0.25) 100%); }
.detail-hero-content { position: relative; z-index: 2; padding: 60px 90px; }
.detail-region { display: inline-block; font-size: 19px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--color-accent); margin-bottom: 10px; text-decoration: none; transition: color 0.3s; }
.detail-region:hover { color: #fff; }
.detail-hero-content h1 { font-size: 56px; font-weight: 400; line-height: 1.1; max-width: 700px; color: #fff; }
.detail-hero-cta { position: relative; z-index: 2; display: flex; align-items: center; justify-content: flex-end; gap: 24px; padding: 0 90px 40px; }
.detail-price { font-size: 22px; font-weight: 400; color: #fff; letter-spacing: 4px; }
.detail-book-btn { display: inline-block; padding: 14px 36px; font-size: 16px; font-family: var(--font-serif); font-weight: bold; color: var(--color-bg); background: var(--color-accent); border-radius: 4px; text-decoration: none; transition: background 0.3s; }
.detail-book-btn:hover { background: #c69740; }
.detail-body { max-width: 900px; padding: 60px 90px 40px; }
.detail-intro { font-size: 18px; line-height: 1.7; margin-bottom: 40px; }
.detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 50px; }
.detail-highlights h2 { font-size: 22px; color: var(--color-accent); margin-bottom: 16px; }
.detail-highlights ul { list-style: none; padding: 0; }
.detail-highlights li { padding: 8px 0; border-bottom: 1px solid rgba(255, 248, 232, 0.08); font-size: 16px; }
.detail-box { margin-bottom: 30px; }
.detail-box h3 { font-size: 18px; color: var(--color-accent); margin-bottom: 8px; }
.detail-box p { font-size: 16px; line-height: 1.6; color: rgba(255, 248, 232, 0.8); }
.hotel-gallery { padding: 0 90px 80px; max-width: 900px; }
.hotel-gallery h2 { font-size: 32px; font-weight: 400; color: var(--color-text); margin-bottom: 30px; }
.gallery-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
.gallery-item { height: 250px; background-size: cover; background-position: center; border-radius: 4px; transition: transform 0.35s ease; cursor: pointer; }
.gallery-item:hover { transform: scale(1.03); }
@media (max-width: 768px) { .detail-hero-content { padding: 30px 25px; } .detail-hero-content h1 { font-size: 38px; } .detail-hero-cta { padding: 0 25px 30px; gap: 16px; } .detail-price { font-size: 18px; } .detail-body { padding: 30px 25px 40px; } .detail-grid { grid-template-columns: 1fr; gap: 30px; } .hotel-gallery { padding: 0 25px 60px; } .gallery-grid { grid-template-columns: 1fr; } }
</style>
