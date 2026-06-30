<template>
  <div class="legal-page">
    <SiteNav :logo="site.logo" :langLabel="site.langLabel" />
    <div class="legal-hero">
      <router-link to="/" class="legal-back">&larr; Zurück zur Startseite</router-link>
      <h1>Cookie-Einstellungen</h1>
    </div>
    <section class="legal-body">
      <div class="legal-block">
        <h2>Ihre Cookie-Einstellungen</h2>
        <p>Hier können Sie Ihre Cookie-Einstellungen für unsere Webseite verwalten. Notwendige Cookies sind für den Betrieb der Webseite unerlässlich und können nicht deaktiviert werden.</p>
      </div>
      <div class="legal-block">
        <h2>Notwendige Cookies</h2>
        <p><strong>Immer aktiv</strong></p>
        <p>Diese Cookies sind zur Funktion der Webseite erforderlich. Sie ermöglichen grundlegende Funktionen wie Seitennavigation und Zugriff auf sichere Bereiche.</p>
      </div>
      <div class="legal-block">
        <h2>Funktionale Cookies</h2>
        <p>Diese Cookies ermöglichen erweiterte Funktionen und Personalisierung, wie z. B. die Speicherung Ihrer bevorzugten Sprache.</p>
        <p><em>Sie können diese in Ihren Browser-Einstellungen deaktivieren.</em></p>
      </div>
      <div class="legal-block">
        <h2>Statistik-Cookies</h2>
        <p>Diese Cookies helfen uns, die Nutzung unserer Webseite anonym auszuwerten und zu verbessern.</p>
        <p><em>Sie können diese in Ihren Browser-Einstellungen deaktivieren.</em></p>
      </div>
      <div class="legal-block">
        <h2>Marketing-Cookies</h2>
        <p>Diese Cookies werden verwendet, um Werbung relevanter für Sie zu gestalten.</p>
        <p><em>Sie können diese in Ihren Browser-Einstellungen deaktivieren.</em></p>
      </div>
      <div class="legal-block">
        <h2>Cookies im Browser verwalten</h2>
        <p>Die meisten Browser bieten die Möglichkeit, Cookies zu verwalten. Sie können Ihren Browser so einstellen, dass er Sie beim Setzen von Cookies benachrichtigt oder Cookies generell ablehnt. Bereits gespeicherte Cookies können Sie jederzeit löschen.</p>
        <p>Weitere Informationen finden Sie in unserem <router-link to="/cookie-hinweis">Cookie-Hinweis</router-link> und <router-link to="/datenschutz">Datenschutz-Hinweis</router-link>.</p>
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
