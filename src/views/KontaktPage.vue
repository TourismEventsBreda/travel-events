<template>
  <div class="legal-page">
    <SiteNav :logo="site.logo" :langLabel="site.langLabel" />
    <div class="legal-hero">
      <router-link to="/" class="legal-back">&larr; Zurück zur Startseite</router-link>
      <h1>Kontakt</h1>
    </div>
    <section class="legal-body">
      <div class="legal-block">
        <h2>Wir sind für Sie da</h2>
        <p>
          Haben Sie Fragen zu unseren Reiseangeboten oder möchten Sie ein persönliches 
          Angebot? Wir freuen uns auf Ihre Nachricht!
        </p>
      </div>
      <div class="legal-block">
        <h2>Kontaktdaten</h2>
        <address>
          <strong>Tourism Events Breda</strong><br />
          Kim Hanke<br />
          Sint Antoniusstraat 67<br />
          4902 PT Oosterhout<br />
          Niederlande
        </address>
        <p style="margin-top:14px;">
          E-Mail: <a href="mailto:info@tourismeventsbreda.com">info@tourismeventsbreda.com</a>
        </p>
      </div>
      <div class="legal-block">
        <h2>Schreiben Sie uns</h2>
        <form class="contact-form" @submit.prevent="handleSubmit">
          <div class="contact-field">
            <input v-model="name" type="text" placeholder="Ihr Name" required />
          </div>
          <div class="contact-field">
            <input v-model="email" type="email" placeholder="Ihre E-Mail-Adresse" required />
          </div>
          <div class="contact-field">
            <input v-model="subject" type="text" placeholder="Betreff" />
          </div>
          <div class="contact-field">
            <textarea v-model="message" placeholder="Ihre Nachricht" rows="6" required></textarea>
          </div>
          <button type="submit" class="contact-btn">Nachricht senden</button>
        </form>
        <p v-if="successMsg" class="contact-success">{{ successMsg }}</p>
      </div>
      <router-link to="/" class="legal-back" style="margin-top:20px;">&larr; Zurück zur Startseite</router-link>
    </section>
    <NewsletterSection :data="newsletter" />

    <AppFooter />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import site from '../data/site.json'
import newsletter from '../data/newsletter.json'
import SiteNav from '../components/SiteNav.vue'
import NewsletterSection from '../components/NewsletterSection.vue'
import AppFooter from '../components/AppFooter.vue'

const name = ref('')
const email = ref('')
const subject = ref('')
const message = ref('')
const successMsg = ref('')

function handleSubmit() {
  successMsg.value = 'Vielen Dank für Ihre Nachricht! Wir melden uns in Kürze bei Ihnen.'
  name.value = ''
  email.value = ''
  subject.value = ''
  message.value = ''
  setTimeout(() => (successMsg.value = ''), 5000)
}
</script>

<style scoped>
.contact-form {
  max-width: 600px;
}

.contact-field {
  margin-bottom: 16px;
}

.contact-field input,
.contact-field textarea {
  width: 100%;
  padding: 14px 16px;
  font-size: 16px;
  font-family: var(--font-serif);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  color: #fff;
  outline: none;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.contact-field input:focus,
.contact-field textarea:focus {
  border-color: var(--color-accent);
}

.contact-field textarea {
  resize: vertical;
}

.contact-btn {
  padding: 14px 40px;
  font-size: 16px;
  font-family: var(--font-serif);
  color: var(--color-bg);
  background: var(--color-accent);
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s;
}

.contact-btn:hover {
  background: #c69740;
}

.contact-success {
  color: var(--color-accent);
  margin-top: 16px;
}
</style>
