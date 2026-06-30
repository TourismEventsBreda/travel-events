<template>
  <div class="legal-page">
    <SiteNav :logo="site.logo" :langLabel="site.langLabel" />
    <div class="legal-hero">
      <router-link to="/" class="legal-back">&larr; Zurück zur Startseite</router-link>
      <h1>Cookie-Hinweis</h1>
    </div>
    <section class="legal-body">
      <div class="legal-block">
        <h2>Über Cookies und ähnliche Technologien</h2>
        <p>
          Cookies sind kleine Datendateien, die es einer Webseite erlauben, Daten auf Ihrem Gerät zu erheben und zu speichern. 
          Sie helfen uns, wichtige Features und Funktionalitäten auf unserer Webseite bereitzustellen.
        </p>
      </div>
      <div class="legal-block">
        <h2>Welche Informationen wir verwenden</h2>
        <ul>
          <li>Browsertyp und -einstellungen</li>
          <li>Informationen zum verwendeten Gerät und Betriebssystem</li>
          <li>Informationen zu Cookies (z. B. Cookie-ID)</li>
          <li>Die IP-Adresse, über die das Gerät auf unsere Website zugreift</li>
          <li>Informationen zum geografischen Standort beim Zugriff auf die Website</li>
        </ul>
      </div>
      <div class="legal-block">
        <h2>Wofür wir Cookies verwenden</h2>
        <p><strong>Notwendige Cookies:</strong> Diese sind zur Funktion der Webseite erforderlich. Sie ermöglichen die Navigation und Nutzung grundlegender Funktionen.</p>
        <p><strong>Funktionale Cookies:</strong> Diese speichern Ihre Präferenzen wie Sprache und Region, um Ihren Besuch komfortabler zu gestalten.</p>
        <p><strong>Statistik-Cookies:</strong> Helfen uns zu verstehen, wie Besucher mit der Webseite interagieren, indem Informationen anonym gesammelt werden.</p>
        <p><strong>Marketing-Cookies:</strong> Werden verwendet, um Besuchern auf anderen Webseiten relevante Anzeigen zu zeigen.</p>
      </div>
      <div class="legal-block">
        <h2>Ihre Wahlmöglichkeiten</h2>
        <p>
          Sie können Ihre Cookie-Einstellungen jederzeit über unsere 
          <router-link to="/cookie-einstellungen">Cookie-Einstellungen</router-link> anpassen.
          Die meisten Browser bieten zudem die Möglichkeit, Cookies zu verwalten oder zu löschen.
        </p>
      </div>
      <div class="legal-block">
        <h2>Änderungen</h2>
        <p>Diesen Cookie-Hinweis können wir jederzeit ändern. Bitte prüfen Sie ihn regelmäßig auf Aktualisierungen.</p>
        <p>Stand: Juni 2026</p>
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
