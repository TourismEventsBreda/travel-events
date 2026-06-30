<template>
  <div class="agentur-page">
    <SiteNav :logo="site.logo" :langLabel="site.langLabel" />

    <div class="agentur-top-bar">
      <router-link to="/" class="agentur-back">&larr; Zurück zur Startseite</router-link>
    </div>

    <!-- ===== HERO ===== -->
    <section class="agentur-hero">
      <div class="agentur-hero-bg" :style="{ backgroundImage: `url(${bgImage})` }"></div>
      <div class="agentur-hero-overlay"></div>
      <div class="agentur-hero-content">
        <h1>Werden Sie TEB Partner – mit Erfahrung zum Erfolg</h1>
        <p>
          Sie kennen sich im Reisegeschäft aus und möchten Ihr Potenzial voll ausschöpfen?
          Profitieren Sie von unserer Expertise, exklusiven Angeboten und persönlichem Support.
        </p>
        <a href="#antrag" class="agentur-cta">Jetzt Partner werden</a>
      </div>
    </section>

    <!-- ===== MODELL ===== -->
    <section class="agentur-section">
      <h2>Das TEB-Partnermodell im Überblick</h2>
      <div class="agentur-grid">
        <div class="agentur-card">
          <div class="agentur-card-icon">🤝</div>
          <h3>Für qualifizierte Reisevermittler</h3>
          <p>
            Das TEB Partnerprogramm richtet sich an Unternehmen, die professionell und
            gewerblich Reisen vermitteln. Voraussetzung ist qualifiziertes Fachpersonal
            mit fundierten Kenntnissen im Reisevertrieb – denn Kompetenz ist die Basis
            für eine erfolgreiche Zusammenarbeit.
          </p>
        </div>
        <div class="agentur-card">
          <div class="agentur-card-icon">🌍</div>
          <h3>Volles Portfolio nach Zulassung</h3>
          <p>
            Nach erfolgreicher Prüfung erhalten Sie Zugriff auf unser gesamtes Angebot:
            maßgeschneiderte Individualreisen, Gruppenreisen, Städtetrips, Incentive-Reisen,
            Eventplanung und alle unsere Destinationen in Europa, Asien und Ozeanien.
          </p>
        </div>
        <div class="agentur-card">
          <div class="agentur-card-icon">✨</div>
          <h3>Maßgeschneiderte Reisen &amp; Events</h3>
          <p>
            Als TEB Partner gestalten Sie flexible Rundreisen, einzigartige Erlebnisse
            und exklusive Events für Ihre Kunden. Von der ersten Idee bis zur Umsetzung
            stehen wir Ihnen mit unserer langjährigen Expertise zur Seite.
          </p>
        </div>
        <div class="agentur-card">
          <div class="agentur-card-icon">📣</div>
          <h3>Rundum-Support für Ihren Erfolg</h3>
          <p>
            Mit persönlicher Betreuung, exklusiven Partnerangeboten und gezielten
            Marketingmaterialien machen wir Ihre Agentur sichtbar und erfolgreich.
            Unser Team begleitet Sie Schritt für Schritt – partnerschaftlich und
            engagiert.
          </p>
        </div>
      </div>
    </section>

    <!-- ===== VORTEILE ===== -->
    <section class="agentur-section agentur-section--alt">
      <h2>Ihre Vorteile als TEB Partner</h2>
      <div class="agentur-benefits">
        <div class="agentur-benefit">
          <span class="agentur-check">✓</span>
          <div>
            <strong>Starke Marke</strong>
            <p>Profitieren Sie von der Strahlkraft und dem Vertrauen der Marke Tourism Events Breda.</p>
          </div>
        </div>
        <div class="agentur-benefit">
          <span class="agentur-check">✓</span>
          <div>
            <strong>Exklusive Konditionen</strong>
            <p>Attraktive Partnerprovisionen und Sonderkonditionen für Ihre Buchungen.</p>
          </div>
        </div>
        <div class="agentur-benefit">
          <span class="agentur-check">✓</span>
          <div>
            <strong>Persönliche Betreuung</strong>
            <p>Ein fester Ansprechpartner für alle Fragen – schnell, direkt und kompetent.</p>
          </div>
        </div>
        <div class="agentur-benefit">
          <span class="agentur-check">✓</span>
          <div>
            <strong>Marketing-Support</strong>
            <p>Professionelle Werbematerialien, digitale Assets und individuelle Beratung für Ihren Auftritt.</p>
          </div>
        </div>
        <div class="agentur-benefit">
          <span class="agentur-check">✓</span>
          <div>
            <strong>Schulungen &amp; Workshops</strong>
            <p>Regelmäßige Produktschulungen und Destination-Workshops für Sie und Ihr Team.</p>
          </div>
        </div>
        <div class="agentur-benefit">
          <span class="agentur-check">✓</span>
          <div>
            <strong>Frühbucher-Zugang</strong>
            <p>Exklusiver Vorab-Zugriff auf neue Destinationen, Angebote und Aktionen.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== VORAUSSETZUNGEN ===== -->
    <section class="agentur-section">
      <h2>Voraussetzungen für die Partnerschaft</h2>
      <div class="agentur-reqs">
        <div class="agentur-req">
          <span class="agentur-num">1</span>
          <p>Gewerbliche Tätigkeit als Reisevermittler oder Reisebüro</p>
        </div>
        <div class="agentur-req">
          <span class="agentur-num">2</span>
          <p>Qualifiziertes Fachpersonal mit Kenntnissen im Reisevertrieb</p>
        </div>
        <div class="agentur-req">
          <span class="agentur-num">3</span>
          <p>Nachweisbare Erfahrung in der Reisebranche</p>
        </div>
        <div class="agentur-req">
          <span class="agentur-num">4</span>
          <p>Fester Geschäftssitz in Deutschland, den Niederlanden oder Belgien</p>
        </div>
      </div>
    </section>

    <!-- ===== ANTRAG / CTA ===== -->
    <section id="antrag" class="agentur-cta-section">
      <h2>Bereit für die Partnerschaft?</h2>
      <p>
        Füllen Sie jetzt das Anfrageformular aus und werden Sie Teil des
        TEB Partnernetzwerks. Wir melden uns innerhalb von 48 Stunden bei Ihnen.
      </p>
      <a href="mailto:info@tourismeventsbreda.com?subject=Partneranfrage%20Reisebüro" class="agentur-cta agentur-cta--large">
        Jetzt Partner werden
      </a>
      <router-link to="/" class="agentur-back">&larr; Zurück zur Startseite</router-link>
    </section>

    <AppFooter text="© 2026 Tourism Events Breda" />
  </div>
</template>

<script setup>
import site from '../data/site.json'
import SiteNav from '../components/SiteNav.vue'
import AppFooter from '../components/AppFooter.vue'

const bgImage = 'europa-bg.jpg'
</script>

<style scoped>
.agentur-page {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-serif);
}

/* Back links */
.agentur-top-bar {
  padding: 16px 90px 0;
}
.agentur-back {
  display: inline-block;
  color: var(--color-accent);
  font-size: 16px;
  text-decoration: none;
  transition: color 0.3s;
  margin: 10px 0;
}
.agentur-back:hover {
  color: var(--color-text);
}

/* ===== HERO ===== */
.agentur-hero {
  position: relative;
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.agentur-hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  z-index: 0;
}
.agentur-hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 35, 28, 0.65);
  z-index: 1;
}
.agentur-hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 800px;
  padding: 80px 30px;
}
.agentur-hero-content h1 {
  font-size: 52px;
  font-weight: 400;
  color: #fff;
  margin-bottom: 24px;
  line-height: 1.15;
}
.agentur-hero-content p {
  font-size: 19px;
  line-height: 1.6;
  color: rgba(255, 248, 232, 0.85);
  margin-bottom: 36px;
}

/* CTA Button */
.agentur-cta {
  display: inline-block;
  font-size: 16px;
  font-weight: bold;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--color-bg);
  background: var(--color-accent);
  padding: 16px 40px;
  border-radius: 4px;
  transition: background 0.3s, transform 0.2s;
}
.agentur-cta:hover {
  background: #c49a3e;
  transform: translateY(-2px);
}
.agentur-cta--large {
  font-size: 18px;
  padding: 18px 50px;
}

/* ===== SECTIONS ===== */
.agentur-section {
  padding: 90px 8% 70px;
  max-width: var(--max-width);
  margin: 0 auto;
}
.agentur-section--alt {
  background: rgba(255, 255, 255, 0.02);
  max-width: none;
  padding: 90px 8% 70px;
}
.agentur-section h2 {
  font-size: 40px;
  font-weight: 400;
  color: var(--color-text);
  text-align: center;
  margin-bottom: 50px;
}

/* Grid Cards */
.agentur-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
}
.agentur-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 248, 232, 0.08);
  padding: 40px 35px;
  border-radius: 4px;
  transition: border-color 0.3s;
}
.agentur-card:hover {
  border-color: rgba(212, 168, 83, 0.25);
}
.agentur-card-icon {
  font-size: 36px;
  margin-bottom: 16px;
}
.agentur-card h3 {
  font-size: 22px;
  font-weight: 400;
  color: var(--color-accent);
  margin-bottom: 14px;
}
.agentur-card p {
  font-size: 16px;
  line-height: 1.65;
  color: rgba(255, 248, 232, 0.7);
}

/* Benefits */
.agentur-benefits {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px 50px;
  max-width: var(--max-width);
  margin: 0 auto;
}
.agentur-benefit {
  display: flex;
  gap: 16px;
  padding: 10px 0;
}
.agentur-check {
  font-size: 20px;
  color: var(--color-accent);
  flex-shrink: 0;
  margin-top: 2px;
}
.agentur-benefit strong {
  display: block;
  font-size: 17px;
  margin-bottom: 4px;
  color: var(--color-text);
}
.agentur-benefit p {
  font-size: 15px;
  line-height: 1.55;
  color: rgba(255, 248, 232, 0.65);
}

/* Requirements */
.agentur-reqs {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}
.agentur-req {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 248, 232, 0.07);
  border-radius: 4px;
}
.agentur-num {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: var(--color-accent);
  color: var(--color-bg);
  font-weight: bold;
  border-radius: 50%;
  flex-shrink: 0;
  font-size: 16px;
}
.agentur-req p {
  font-size: 16px;
  line-height: 1.5;
  color: rgba(255, 248, 232, 0.8);
}

/* Bottom CTA */
.agentur-cta-section {
  text-align: center;
  padding: 90px 30px 100px;
  background: linear-gradient(
    to bottom,
    rgba(0, 59, 47, 0) 0%,
    rgba(0, 59, 47, 0.6) 100%
  );
}
.agentur-cta-section h2 {
  font-size: 40px;
  font-weight: 400;
  margin-bottom: 18px;
}
.agentur-cta-section p {
  font-size: 18px;
  color: rgba(255, 248, 232, 0.7);
  max-width: 600px;
  margin: 0 auto 36px;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .agentur-hero-content h1 {
    font-size: 34px;
  }
  .agentur-grid,
  .agentur-benefits,
  .agentur-reqs {
    grid-template-columns: 1fr;
  }
  .agentur-section h2,
  .agentur-cta-section h2 {
    font-size: 28px;
  }
}
</style>
