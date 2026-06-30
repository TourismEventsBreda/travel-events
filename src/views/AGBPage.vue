<template>
  <div class="legal-page">
    <SiteNav :logo="site.logo" :langLabel="site.langLabel" />
    <div class="legal-hero">
      <router-link to="/" class="legal-back">&larr; Zurück zur Startseite</router-link>
      <h1>Allgemeine Geschäftsbedingungen (AGB)</h1>
    </div>
    <section class="legal-body">
      <div class="legal-block">
        <h2>1. Geltungsbereich</h2>
        <p>
          Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle über Tourism Events Breda 
          vermittelten Reise-, Event- und sonstigen Dienstleistungen. Abweichende Bedingungen 
          des Kunden werden nicht anerkannt.
        </p>
      </div>
      <div class="legal-block">
        <h2>2. Vertragsschluss</h2>
        <p>
          Die Darstellung von Angeboten auf unserer Webseite stellt keine verbindliche 
          Offerte dar. Ein Vertrag kommt erst durch unsere schriftliche Buchungsbestätigung 
          zustande. Wir behalten uns das Recht vor, Anfragen ohne Angabe von Gründen abzulehnen.
        </p>
      </div>
      <div class="legal-block">
        <h2>3. Preise und Zahlungsbedingungen</h2>
        <p>
          Alle angegebenen Preise verstehen sich, sofern nicht anders angegeben, 
          in Euro und inklusive der gesetzlichen Mehrwertsteuer. 
          Die Zahlung erfolgt nach den in der Buchungsbestätigung angegebenen Konditionen.
        </p>
      </div>
      <div class="legal-block">
        <h2>4. Stornierung und Umbuchung</h2>
        <p>
          Stornierungen und Umbuchungen bedürfen der Schriftform. 
          Die genauen Stornierungsbedingungen richten sich nach dem jeweiligen Angebot 
          und werden mit der Buchungsbestätigung mitgeteilt.
        </p>
        <p>
          Bei Stornierungen können folgende Gebühren anfallen:
        </p>
        <ul>
          <li>Bis 30 Tage vor Reisebeginn: 20 % des Reisepreises</li>
          <li>Bis 14 Tage vor Reisebeginn: 50 % des Reisepreises</li>
          <li>Bis 7 Tage vor Reisebeginn: 80 % des Reisepreises</li>
          <li>Danach oder bei Nichterscheinen: 100 % des Reisepreises</li>
        </ul>
      </div>
      <div class="legal-block">
        <h2>5. Leistungsänderungen</h2>
        <p>
          TEB behält sich das Recht vor, Leistungsänderungen vorzunehmen, soweit diese 
          zumutbar sind und der Gesamtcharakter der gebuchten Leistung nicht beeinträchtigt wird.
        </p>
      </div>
      <div class="legal-block">
        <h2>6. Haftung</h2>
        <p>
          TEB haftet im Rahmen der gesetzlichen Bestimmungen. Die Haftung für leichte 
          Fahrlässigkeit ist ausgeschlossen, sofern keine vertragswesentlichen Pflichten 
          verletzt werden. Bei der Verletzung vertragswesentlicher Pflichten ist die Haftung 
          auf den vertragstypisch vorhersehbaren Schaden begrenzt.
        </p>
      </div>
      <div class="legal-block">
        <h2>7. Reiseversicherung</h2>
        <p>
          Wir empfehlen den Abschluss einer Reiserücktritts- und Reisekrankenversicherung. 
          Auf Wunsch informieren wir Sie gerne über entsprechende Angebote.
        </p>
      </div>
      <div class="legal-block">
        <h2>8. Datenschutz</h2>
        <p>
          Informationen zum Umgang mit Ihren personenbezogenen Daten finden Sie in unserem 
          <router-link to="/datenschutz">Datenschutz-Hinweis</router-link>.
        </p>
      </div>
      <div class="legal-block">
        <h2>9. Schlussbestimmungen</h2>
        <p>
          Es gilt das Recht der Niederlande. Gerichtsstand ist, soweit gesetzlich zulässig, 
          der Sitz von Tourism Events Breda.
        </p>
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
