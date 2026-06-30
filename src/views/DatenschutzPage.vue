<template>
  <div class="legal-page">
    <SiteNav :logo="site.logo" :langLabel="site.langLabel" />
    <div class="legal-hero">
      <router-link to="/" class="legal-back">&larr; Zurück zur Startseite</router-link>
      <h1>Datenschutz-Hinweis</h1>
    </div>
    <section class="legal-body">
      <div class="legal-block">
        <h2>Umfang dieses Datenschutzhinweises</h2>
        <p>
          Tourism Events Breda erhebt und verarbeitet Ihre Daten als verantwortliche Stelle. 
          Wir sind dem Grundsatz verpflichtet, das Richtige zu tun, wenn es darum geht, 
          wie wir Ihre personenbezogenen Daten erheben, verwenden und schützen.
        </p>
        <p>Dieser Hinweis erklärt:</p>
        <ul>
          <li>Welche Arten personenbezogener Daten wir erheben und weshalb</li>
          <li>Wann und wie wir personenbezogene Daten teilen</li>
          <li>Ihre Rechte bezüglich Ihrer personenbezogenen Daten</li>
        </ul>
      </div>
      <div class="legal-block">
        <h2>Personenbezogene Daten, die wir erheben</h2>
        <p>Wenn Sie sich für unsere Dienstleistungen registrieren oder mit uns in Kontakt treten, übermitteln Sie uns möglicherweise:</p>
        <ul>
          <li>Ihre Personalien (Name, Anschrift, E-Mail-Adresse, Telefonnummer)</li>
          <li>Bei Buchungen: Mitreisende, Zahlungsdaten, gebuchte Produkte</li>
          <li>Informationen über Ihr Surfverhalten auf unserer Webseite</li>
          <li>Ihre Präferenzen und Interessen</li>
        </ul>
      </div>
      <div class="legal-block">
        <h2>Verwendung Ihrer personenbezogenen Daten</h2>
        <p>Wir verwenden Ihre Daten:</p>
        <ul>
          <li>Zur Bereitstellung der von Ihnen angeforderten Dienstleistungen</li>
          <li>Zur Verbesserung unserer Produkte und Dienstleistungen</li>
          <li>Zur Kommunikation mit Ihnen (z. B. bei Rückfragen zu Buchungen)</li>
          <li>Für Marketingzwecke — nur mit Ihrer Einwilligung</li>
        </ul>
      </div>
      <div class="legal-block">
        <h2>Weitergabe Ihrer Daten</h2>
        <p>
          Wir geben Ihre Daten nur an Dritte weiter, soweit dies zur Erfüllung Ihrer Buchung 
          erforderlich ist (z. B. an Hotels, Transportunternehmen) oder wir gesetzlich dazu verpflichtet sind. 
          Wir veräußern Ihre personenbezogenen Daten nicht an Dritte.
        </p>
      </div>
      <div class="legal-block">
        <h2>Schutz Ihrer Daten</h2>
        <p>
          Wir treffen geeignete technische und organisatorische Sicherheitsmaßnahmen, 
          um Ihre Daten vor unbefugtem Zugriff zu schützen. 
          Unsere Webseite verwendet SSL-Verschlüsselung für die sichere Übertragung Ihrer Daten.
        </p>
      </div>
      <div class="legal-block">
        <h2>Aufbewahrung von Daten</h2>
        <p>
          Ihre personenbezogenen Daten werden gelöscht, sobald sie für die genannten Zwecke nicht mehr 
          erforderlich sind, es sei denn, gesetzliche Aufbewahrungspflichten stehen dem entgegen.
        </p>
      </div>
      <div class="legal-block">
        <h2>Ihre Rechte</h2>
        <p>Sie haben das Recht auf:</p>
        <ul>
          <li>Auskunft über Ihre gespeicherten Daten</li>
          <li>Berichtigung unrichtiger Daten</li>
          <li>Löschung Ihrer Daten („Recht auf Vergessenwerden")</li>
          <li>Einschränkung der Verarbeitung</li>
          <li>Datenübertragbarkeit</li>
          <li>Widerspruch gegen die Verarbeitung</li>
        </ul>
        <p>Kontaktieren Sie uns hierzu per E-Mail an <a href="mailto:info@tourismeventsbreda.com">info@tourismeventsbreda.com</a>.</p>
      </div>
      <div class="legal-block">
        <h2>Cookies</h2>
        <p>Informationen zu unserem Einsatz von Cookies finden Sie in unserem <router-link to="/cookie-hinweis">Cookie-Hinweis</router-link>.</p>
      </div>
      <div class="legal-block">
        <h2>Änderungen</h2>
        <p>Diesen Datenschutzhinweis können wir jederzeit ändern. Stand: Juni 2026</p>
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
