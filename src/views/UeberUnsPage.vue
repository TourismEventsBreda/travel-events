<template>
  <div class="legal-page">
    <SiteNav :logo="site.logo" :langLabel="site.langLabel" />
    <div class="legal-hero">
      <router-link to="/" class="legal-back">&larr; Zurück zur Startseite</router-link>
      <h1>Über uns</h1>
    </div>
    <section class="legal-body">
      <div class="legal-block">
        <h2>Wer wir sind</h2>
        <p>
          Tourism Events Breda ist Ihr persönlicher Reise- und Event-Spezialist mit Sitz 
          in Oosterhout, Niederlande. Wir verbinden langjährige Erfahrung in der Reisebranche 
          mit einer tiefen Leidenschaft für besondere Erlebnisse.
        </p>
      </div>
      <div class="legal-block">
        <h2>Unsere Mission</h2>
        <p>
          Wir glauben, dass jede Reise einzigartig sein sollte. Deshalb stellen wir für 
          unsere Kunden maßgeschneiderte Reiseerlebnisse zusammen – von Städtereisen über 
          luxuriöse Strandurlaube bis hin zu kulturellen Entdeckungsreisen. Unser Ziel: 
          Reisen, die begeistern und in Erinnerung bleiben.
        </p>
      </div>
      <div class="legal-block">
        <h2>Unser Team</h2>
        <p>
          Hinter Tourism Events Breda steht ein engagiertes Team unter der Leitung von 
          Kim Hanke. Mit einem Netzwerk aus erfahrenen Partnern und Dienstleistern 
          sorgen wir dafür, dass jedes Detail Ihrer Reise perfekt organisiert ist.
        </p>
      </div>
      <div class="legal-block">
        <h2>Unsere Werte</h2>
        <ul>
          <li><strong>Persönlich:</strong> Wir nehmen uns Zeit für Ihre Wünsche</li>
          <li><strong>Qualität:</strong> Sorgfältig ausgewählte Partner und Unterkünfte</li>
          <li><strong>Transparenz:</strong> Klare Kommunikation und faire Preise</li>
          <li><strong>Nachhaltigkeit:</strong> Verantwortungsbewusstes Reisen fördern</li>
        </ul>
      </div>
      <router-link to="/" class="legal-back" style="margin-top:20px;">&larr; Zurück zur Startseite</router-link>
    </section>
    <AppFooter />
  </div>
</template>

<script setup>
import site from '../data/site.json'
import SiteNav from '../components/SiteNav.vue'
import AppFooter from '../components/AppFooter.vue'
</script>
