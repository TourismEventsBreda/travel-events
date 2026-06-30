<template>
  <div class="legal-page">
    <SiteNav :logo="site.logo" :langLabel="site.langLabel" />
    <div class="legal-hero">
      <router-link to="/" class="legal-back">&larr; Zurück zur Startseite</router-link>
      <h1>Häufig gestellte Fragen (FAQ)</h1>
    </div>
    <section class="legal-body">
      <div class="legal-block">
        <h2>Buchung & Angebote</h2>
        <p><strong>Wie buche ich eine Reise?</strong></p>
        <p>Sie können uns ganz einfach per E-Mail an <a href="mailto:info@tourismeventsbreda.com">info@tourismeventsbreda.com</a> kontaktieren oder das <router-link to="/kontakt">Kontaktformular</router-link> nutzen. Wir erstellen Ihnen ein individuelles Angebot.</p>

        <p style="margin-top:18px;"><strong>Sind die Preise auf der Webseite verbindlich?</strong></p>
        <p>Alle Preise verstehen sich als Richtpreise. Das endgültige Angebot mit verbindlichem Preis erhalten Sie nach Ihrer Anfrage von uns.</p>
      </div>
      <div class="legal-block">
        <h2>Zahlung</h2>
        <p><strong>Welche Zahlungsmethoden werden akzeptiert?</strong></p>
        <p>Wir akzeptieren Überweisungen und in Absprache auch andere Zahlungsmethoden. Die genauen Zahlungsmodalitäten teilen wir Ihnen mit der Buchungsbestätigung mit.</p>

        <p style="margin-top:18px;"><strong>Wann ist die Zahlung fällig?</strong></p>
        <p>In der Regel ist eine Anzahlung von 20 % bei Buchung und der Restbetrag 30 Tage vor Reisebeginn fällig. Genaue Fristen entnehmen Sie bitte Ihrer Buchungsbestätigung.</p>
      </div>
      <div class="legal-block">
        <h2>Stornierung & Umbuchung</h2>
        <p><strong>Kann ich meine Reise kostenlos stornieren?</strong></p>
        <p>Die Stornierungsbedingungen hängen vom jeweiligen Angebot ab. Grundsätzlich gelten die in unseren <router-link to="/agb">AGB</router-link> genannten Fristen. Wir empfehlen den Abschluss einer Reiserücktrittsversicherung.</p>

        <p style="margin-top:18px;"><strong>Sind Umbuchungen möglich?</strong></p>
        <p>Umbuchungen sind in der Regel möglich, können jedoch mit zusätzlichen Kosten verbunden sein. Bitte kontaktieren Sie uns frühzeitig.</p>
      </div>
      <div class="legal-block">
        <h2>Reiseunterlagen & Informationen</h2>
        <p><strong>Wann erhalte ich meine Reiseunterlagen?</strong></p>
        <p>Sie erhalten Ihre vollständigen Reiseunterlagen ca. 14 Tage vor Reisebeginn per E-Mail.</p>

        <p style="margin-top:18px;"><strong>Benötige ich einen Reisepass oder ein Visum?</strong></p>
        <p>Die Einreisebestimmungen variieren je nach Reiseziel. Wir informieren Sie bei Buchung über die für Ihre Reise geltenden Bestimmungen.</p>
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
