<template>
  <div class="detail-page">
    <section class="detail-hero" :style="{ backgroundImage: `url(/breda.jpg)` }">
      <div class="detail-hero-overlay"></div>
      <SiteNav :logo="site.logo" :langLabel="site.langLabel" />
      <div class="detail-hero-content">
        <router-link to="/destination/breda-niederlande" class="detail-region">Breda, Niederlande</router-link>
        <h1>Wochenendtrip</h1>
      </div>
      <div class="detail-hero-cta">
        <span class="detail-price">ab 420 € p.P.</span>
        <a href="/#/kontakt" class="detail-book-btn">Jetzt buchen</a>
      </div>
    </section>

    <section class="detail-body">
      <p class="detail-intro">Das perfekte Wochenende in Breda: Mittelalter-Flair trifft auf burgundische Lebensart. Entdecken Sie die versteckten Innenhöfe, genießen Sie die kreative Gastronomie und lassen Sie sich vom Charme der alten Oranierstadt verzaubern.</p>
      <div class="detail-grid">
        <div class="detail-highlights">
          <h2>Inkludierte Leistungen</h2>
          <ul>
            <li>Stadtführung durch die mittelalterliche Altstadt und den Begijnhof</li>
            <li>Besuch der Grote Kerk mit Besteigung des 97 Meter hohen Turms</li>
            <li>Kulinarische Tour – von holländischen Bitterballen bis zur Sterneküche</li>
            <li>Bootstour auf den Bredaer Grachten – die Stadt vom Wasser aus erleben</li>
          </ul>
        </div>
        <div class="detail-info">
          <div class="detail-box">
            <h3>Beste Reisezeit</h3>
            <p>März bis Oktober – milde Temperaturen, blühende Parks und lebendige Terrassen.</p>
          </div>
          <div class="detail-box">
            <h3>Unser Tipp</h3>
            <p>Der Samstagsmarkt am Grote Markt ist ein Muss – frischer Käse, Blumen und Trödel.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="travel-cats">
      <p class="tc-eyebrow">Highlights</p>
      <h2>Während deiner Reise wartet auf dich</h2>
      <div class="tc-grid">
        <article v-for="item in inclusions" :key="item.title" class="tc-card">
          <div class="tc-img-wrap"><img :src="item.image" :alt="item.title" /></div>
          <div class="tc-body"><h3>{{ item.title }}</h3><p>{{ item.description }}</p></div>
        </article>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup>
import site from '../data/site.json'
import SiteNav from '../components/SiteNav.vue'
import AppFooter from '../components/AppFooter.vue'

const inclusions = [
  { title: 'Stadtführung', image: 'staedtetrip.jpg', description: 'Private deutschsprachige Stadtführung zu allen Highlights der Oranierstadt.' },
  { title: 'Transfer', image: 'gruppenreisen.jpg', description: 'Flughafentransfer und ÖPNV-Ticket für das gesamte Wochenende inklusive.' },
  { title: 'Kulinarik', image: 'adrenalin.jpg', description: 'Gutschein für ein 3-Gänge-Menü in einem der besten Restaurants am Grote Markt.' },
  { title: 'Unterkunft', image: 'incentive.jpg', description: 'Charmantes Stadthotel im historischen Zentrum – Frühstück und Grachtenblick inklusive.' }
]
</script>

<style scoped>
@import '../styles/_legal.css';
.detail-page { background: var(--color-bg); color: var(--color-text); font-family: var(--font-serif); }
.detail-hero { position: relative; height: 60vh; min-height: 400px; background-size: cover; background-position: center; display: flex; flex-direction: column; justify-content: space-between; }
.detail-hero-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0, 59, 47, 0.96) 0%, rgba(0, 0, 0, 0.25) 60%, rgba(0, 0, 0, 0.25) 100%); }
.detail-hero-content { position: relative; z-index: 2; padding: 60px 90px; }
.detail-region { display: inline-block; font-size: 19px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--color-accent); margin-bottom: 10px; text-decoration: none; transition: color 0.3s; } .detail-region:hover { color: #fff; }
.detail-hero-content h1 { font-size: 56px; font-weight: 400; line-height: 1.1; max-width: 700px; color: #fff; }
.detail-hero-cta { position: relative; z-index: 2; display: flex; align-items: center; justify-content: flex-end; gap: 24px; padding: 0 90px 40px; }
.detail-price { font-size: 22px; font-weight: 400; color: #fff; }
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
.travel-cats { background: var(--color-bg); text-align: center; padding: 20px 8% 100px; }
.tc-eyebrow { font-size: 16px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.14em; color: var(--color-accent); margin-bottom: 14px; }
.travel-cats h2 { font-size: 42px; font-weight: 400; color: var(--color-text); margin-bottom: 50px; }
.tc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; max-width: 1200px; margin: 0 auto; }
.tc-card { text-align: left; transition: transform 0.35s ease; }
.tc-card:hover { transform: translateY(-6px); }
.tc-img-wrap { overflow: hidden; border-radius: 4px; margin-bottom: 16px; }
.tc-img-wrap img { width: 100%; height: 260px; object-fit: cover; display: block; transition: transform 0.5s ease; }
.tc-card:hover .tc-img-wrap img { transform: scale(1.05); }
.tc-body h3 { font-size: 18px; color: var(--color-text); margin-bottom: 6px; }
.tc-body p { font-size: 14px; color: rgba(255, 248, 232, 0.7); line-height: 1.5; }
@media (max-width: 768px) { .detail-hero-content { padding: 30px 25px; } .detail-hero-content h1 { font-size: 38px; } .detail-hero-cta { padding: 0 25px 30px; gap: 16px; } .detail-price { font-size: 18px; } .detail-body { padding: 30px 25px 40px; } .detail-grid { grid-template-columns: 1fr; gap: 30px; } .tc-grid { grid-template-columns: repeat(2, 1fr); } }
</style>
