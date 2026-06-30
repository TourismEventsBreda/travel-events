<template>
  <div class="legal-page">
    <SiteNav :logo="site.logo" :langLabel="site.langLabel" />
    <div class="legal-hero">
      <router-link to="/" class="legal-back">&larr; Zurück zur Startseite</router-link>
      <h1>Nutzungsbedingungen</h1>
    </div>
    <section class="legal-body">
      <div class="legal-block">
        <h2>1. Allgemeines</h2>
        <p>
          Diese Nutzungsbedingungen gelten für die Webseite von Tourism Events Breda (nachfolgend „TEB-Webseite"). 
          Durch die Nutzung der TEB-Webseite erklären Sie sich mit diesen Nutzungsbedingungen einverstanden.
        </p>
        <p>
          TEB unterhält die Webseite zu dem Zweck, Ihnen Informationen über Reise- und Eventangebote 
          bereitzustellen sowie die Möglichkeit, Kontakt aufzunehmen und Buchungsanfragen zu stellen.
        </p>
      </div>
      <div class="legal-block">
        <h2>2. Nutzung</h2>
        <p>
          Die Nutzung der TEB-Webseite darf nur im Einklang mit den gesetzlichen Bestimmungen 
          und diesen Nutzungsbedingungen erfolgen. TEB behält sich das Recht vor, den Zugang 
          zur Webseite ohne Ankündigung zu beschränken.
        </p>
        <p>Der Nutzer muss mindestens 18 Jahre alt und voll geschäftsfähig sein.</p>
        <p>
          Die TEB-Webseite und deren Inhalte dürfen nicht verändert, vervielfältigt, 
          weitergegeben, verkauft oder veröffentlicht werden. Zulässig ist die Anfertigung 
          einer Kopie für private, nicht-gewerbliche Nutzung.
        </p>
      </div>
      <div class="legal-block">
        <h2>3. Urheberrecht und Marken</h2>
        <p>
          Alle Texte, Bilder, Grafiken und sonstigen Inhalte auf der TEB-Webseite unterliegen 
          dem Schutz des Urheberrechts und anderer Schutzrechte. Diese Inhalte stehen 
          ausschließlich Tourism Events Breda zu, es sei denn, die Inhaberschaft eines 
          Dritten ist besonders gekennzeichnet.
        </p>
        <p>
          Es ist ausdrücklich untersagt, Inhalte der TEB-Webseite automatisiert zu sammeln, 
 zu vervielfältigen oder anderweitig zu verwenden.
        </p>
      </div>
      <div class="legal-block">
        <h2>4. Haftungsausschluss</h2>
        <p>
          Die TEB-Webseite stellt ein unverbindliches Informationsangebot dar. TEB bemüht sich, 
          die Informationen aktuell und zutreffend zu halten, übernimmt jedoch keine Gewähr 
          für Richtigkeit und Vollständigkeit.
        </p>
        <p>
          TEB schließt die Haftung für Schäden aus der Nutzung der Webseite aus, 
          soweit diese nicht auf Vorsatz oder grober Fahrlässigkeit beruhen.
        </p>
      </div>
      <div class="legal-block">
        <h2>5. Verlinkungen zu anderen Webseiten</h2>
        <p>
          Die TEB-Webseite kann Verlinkungen zu Webseiten anderer Anbieter enthalten. 
          TEB übernimmt keine Haftung für Inhalte verlinkter Webseiten.
        </p>
      </div>
      <div class="legal-block">
        <h2>6. Änderungen</h2>
        <p>
          TEB behält sich das Recht vor, diese Nutzungsbedingungen jederzeit zu ändern. 
          Stand: Juni 2026
        </p>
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
