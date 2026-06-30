<template>
  <section class="newsletter">
    <h2>{{ data.title }}</h2>
    <p class="newsletter-sub">{{ data.subtitle }}</p>

    <form class="newsletter-form" @submit.prevent="handleSubmit">
      <div class="newsletter-fields">
        <input
          v-model="firstName"
          type="text"
          :placeholder="data.firstNamePlaceholder"
          class="newsletter-input"
          required
        />
        <input
          v-model="email"
          type="email"
          :placeholder="data.emailPlaceholder"
          class="newsletter-input"
          required
        />
      </div>

      <label class="newsletter-check">
        <input type="checkbox" v-model="privacyAccepted" required />
        <span>{{ data.privacyText }}</span>
      </label>

      <button type="submit" class="newsletter-btn">Anmelden</button>
    </form>

    <p v-if="successMsg" class="newsletter-success">{{ successMsg }}</p>
  </section>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  data: { type: Object, required: true }
})

const firstName = ref('')
const email = ref('')
const privacyAccepted = ref(false)
const successMsg = ref('')

function handleSubmit() {
  successMsg.value = 'Vielen Dank! Sie haben sich erfolgreich angemeldet.'
  firstName.value = ''
  email.value = ''
  privacyAccepted.value = false
  setTimeout(() => (successMsg.value = ''), 4000)
}
</script>

<style scoped>
.newsletter {
  background: var(--color-bg);
  text-align: center;
  padding: 90px 20px 70px;
}

.newsletter h2 {
  font-size: 42px;
  font-weight: 400;
  color: var(--color-text);
  margin-bottom: 12px;
}

.newsletter-sub {
  font-size: 18px;
  color: rgba(255, 248, 232, 0.75);
  margin-bottom: 40px;
}

.newsletter-form {
  max-width: 600px;
  margin: 0 auto;
}

.newsletter-fields {
  display: flex;
  gap: 16px;
  margin-bottom: 18px;
}

.newsletter-input {
  flex: 1;
  padding: 14px 18px;
  font-size: 16px;
  font-family: var(--font-serif);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  color: #fff;
  outline: none;
  transition: border-color 0.3s;
}

.newsletter-input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.newsletter-input:focus {
  border-color: var(--color-accent);
}

.newsletter-check {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  color: rgba(255, 248, 232, 0.7);
  text-align: left;
  margin-bottom: 24px;
  cursor: pointer;
}

.newsletter-check input[type="checkbox"] {
  margin-top: 2px;
  accent-color: var(--color-accent);
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.newsletter-btn {
  padding: 14px 50px;
  font-size: 16px;
  font-weight: bold;
  font-family: var(--font-serif);
  letter-spacing: 0.06em;
  background: var(--color-accent);
  color: var(--color-bg);
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s, transform 0.2s;
}

.newsletter-btn:hover {
  background: #c49a3e;
  transform: translateY(-1px);
}

.newsletter-success {
  color: var(--color-accent);
  margin-top: 20px;
  font-size: 18px;
}

@media (max-width: 768px) {
  .newsletter h2 {
    font-size: 28px;
  }
  .newsletter-fields {
    flex-direction: column;
  }
}
</style>
