<template>
  <div class="legal-page">
    <SiteNav :logo="site.logo" :langLabel="site.langLabel" />
    <div class="legal-hero">
      <router-link to="/" class="legal-back">&larr; Zurück zur Startseite</router-link>
      <h1>Reiseziele</h1>
    </div>
    <section class="legal-body">
      <div class="legal-block">
        <h2>Entdecken Sie unsere Destinationen</h2>
        <p>
          Von malerischen Küstenorten über pulsierende Metropolen bis hin zu 
          Naturparadiesen – wir bieten eine sorgfältig zusammengestellte Auswahl 
          an Reisezielen für jeden Geschmack.
        </p>
      </div>
      <div class="legal-block">
        <h2>Europa</h2>
        <ul>
          <li><strong>Niederlande:</strong> Amsterdam, Den Haag, Rotterdam, Maastricht</li>
          <li><strong>Belgien:</strong> Brüssel, Brügge, Antwerpen, Gent</li>
          <li><strong>Deutschland:</strong> Berlin, Hamburg, München, Köln</li>
          <li><strong>Frankreich:</strong> Paris, Nizza, Lyon, Bordeaux</li>
          <li><strong>Italien:</strong> Rom, Venedig, Florenz, Amalfiküste</li>
          <li><strong>Spanien:</strong> Barcelona, Madrid, Sevilla, Mallorca</li>
        </ul>
      </div>
      <div class="legal-block">
        <h2>Fernreisen</h2>
        <ul>
          <li><strong>Asien:</strong> Thailand, Vietnam, Japan, Indonesien</li>
          <li><strong>Nordamerika:</strong> USA, Kanada, Mexiko</li>
          <li><strong>Karibik:</strong> Dominikanische Republik, Kuba, Jamaika</li>
          <li><strong>Afrika:</strong> Südafrika, Marokko, Tansania</li>
        </ul>
      </div>
      <div class="legal-block">
        <h2>Reisearten</h2>
        <ul>
          <li>Städtereisen & Kulturreisen</li>
          <li>Strand- & Badeurlaub</li>
          <li>Rundreisen & Abenteuerreisen</li>
          <li>Luxusreisen & Wellness</li>
          <li>Gruppenreisen & Events</li>
          <li>50Plus-Reisen</li>
        </ul>
      </div>
      <div class="legal-block">
        <h2>Maßgeschneiderte Reisen</h2>
        <p>
          Ihr Wunschziel ist nicht dabei? Kein Problem! Wir stellen Ihre Reise 
          individuell zusammen. <router-link to="/kontakt">Kontaktieren Sie uns</router-link> für ein persönliches Angebot.
        </p>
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
