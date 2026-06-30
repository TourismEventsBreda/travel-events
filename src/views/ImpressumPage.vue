<template>
  <div class="impressum-page">
    <SiteNav :logo="site.logo" :langLabel="site.langLabel" />

    <div class="impressum-hero">
      <router-link to="/" class="impressum-back">&larr; Zurück zur Startseite</router-link>
      <h1>Impressum</h1>
    </div>

    <section class="impressum-body">
      <div class="impressum-block">
        <h2>Angaben gemäß § 5 TMG</h2>
        <address>
          <strong>Tourism Events Breda</strong><br />
          Kim Hanke<br />
          Sint Antoniusstraat 67<br />
          4902 PT Oosterhout<br />
          Niederlande
        </address>
      </div>

      <div class="impressum-block">
        <h2>Kontakt</h2>
        <p>
          E-Mail: <a href="mailto:info@tourismeventsbreda.com">info@tourismeventsbreda.com</a>
        </p>
      </div>

      <div class="impressum-block">
        <h2>Umsatzsteuer-ID</h2>
        <p>
          Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:<br />
          <strong>NL004788658B27</strong>
        </p>
      </div>

      <div class="impressum-block">
        <h2>Handelsregister</h2>
        <p>
          Kamer van Koophandel (KvK) Nummer:<br />
          <strong>90112814</strong>
        </p>
      </div>

      <div class="impressum-block">
        <h2>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
        <p>Kim Hanke (Anschrift wie oben)</p>
      </div>

      <div class="impressum-block">
        <h2>EU-Streitschlichtung</h2>
        <p>
          Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:
          <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">
            https://ec.europa.eu/consumers/odr/
          </a>
        </p>
      </div>

      <div class="impressum-block">
        <h2>Verbraucherstreitbeilegung / Universalschlichtungsstelle</h2>
        <p>
          Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </div>

      <div class="impressum-block">
        <h2>Haftung für Inhalte</h2>
        <p>
          Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
          nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
          Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
          Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
          Tätigkeit hinweisen.
        </p>
      </div>

      <div class="impressum-block">
        <h2>Haftung für Links</h2>
        <p>
          Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen
          Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.
          Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der
          Seiten verantwortlich.
        </p>
      </div>

      <div class="impressum-block">
        <h2>Urheberrecht</h2>
        <p>
          Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen
          dem Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
          Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung
          des jeweiligen Autors bzw. Erstellers.
        </p>
      </div>
      <router-link to="/" class="impressum-back-bottom">&larr; Zurück zur Startseite</router-link>
    </section>

    <AppFooter text="© 2026 Tourismus Events Breda" />
  </div>
</template>

<script setup>
import site from '../data/site.json'
import SiteNav from '../components/SiteNav.vue'
import AppFooter from '../components/AppFooter.vue'
</script>

<style scoped>
.impressum-page {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-serif);
  min-height: 100vh;
}

.impressum-hero {
  background: linear-gradient(
    to bottom,
    rgba(0, 59, 47, 0.3) 0%,
    var(--color-bg) 100%
  );
  padding: 30px 90px 30px;
}

.impressum-back,
.impressum-back-bottom {
  display: inline-block;
  color: var(--color-accent);
  font-size: 16px;
  text-decoration: none;
  margin-bottom: 18px;
  transition: color 0.3s;
}
.impressum-back:hover,
.impressum-back-bottom:hover {
  color: var(--color-text);
}

.impressum-back-bottom {
  margin-top: 30px;
  margin-bottom: 0;
}

.impressum-hero h1 {
  font-size: 56px;
  font-weight: 400;
  color: #fff;
}

.impressum-body {
  max-width: 900px;
  padding: 40px 90px 80px;
}

.impressum-block {
  margin-bottom: 40px;
  text-align: left;
}

.impressum-block h2 {
  font-size: 22px;
  font-weight: 400;
  color: var(--color-accent);
  margin-bottom: 14px;
  text-align: left;
}

.impressum-block p,
.impressum-block address {
  font-size: 16px;
  line-height: 1.7;
  font-style: normal;
  text-align: left;
  color: rgba(255, 248, 232, 0.85);
}

.impressum-block a {
  color: var(--color-accent);
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.3s;
}
.impressum-block a:hover {
  color: var(--color-text);
}

.impressum-block strong {
  color: var(--color-text);
}

@media (max-width: 768px) {
  .impressum-hero {
    padding: 20px 25px 20px;
  }
  .impressum-hero h1 {
    font-size: 38px;
  }
  .impressum-body {
    padding: 30px 25px 60px;
  }
}
</style>
