<template>
  <div class="fit-page">
    <!-- Hero -->
    <HeroSection
      bgImage="individuelle-reisen.jpg"
      :title="data.hero.title"
      :text="data.hero.text"
      :siteData="site"
    />

    <!-- Features -->
    <section class="features">
      <div v-for="f in data.features" :key="f.title" class="feature">
        <div class="icon">{{ f.icon }}</div>
        <h3>{{ f.title }}</h3>
        <p>{{ f.text }}</p>
      </div>
    </section>

    <!-- Process -->
    <section class="process">
      <h2>{{ data.process.title }}</h2>
      <div class="steps">
        <div v-for="step in data.process.steps" :key="step.number" class="step">
          <span class="step-number">{{ step.number }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </div>
      </div>
    </section>

    <!-- Examples -->
    <section class="examples">
      <h2>{{ data.examples.title }}</h2>
      <p class="examples-subtitle">{{ data.examples.subtitle }}</p>
      <div class="trip-cards">
        <article v-for="trip in data.examples.trips" :key="trip.title" class="trip-card">
          <div
            class="trip-card-image"
            :style="{ backgroundImage: `url(${trip.image})` }"
          ></div>
          <div class="trip-card-body">
            <span class="days">{{ trip.days }}</span>
            <h3>{{ trip.title }}</h3>
            <p>{{ trip.text }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="testimonials">
      <h2>{{ data.testimonials.title }}</h2>
      <div class="quotes">
        <blockquote v-for="q in data.testimonials.quotes" :key="q.author" class="quote">
          <p>„{{ q.text }}“</p>
          <span class="quote-author">{{ q.author }}</span>
        </blockquote>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <h2>{{ data.cta.title }}</h2>
      <p>{{ data.cta.text }}</p>
      <a href="#" class="btn">{{ data.cta.button }}</a>
    </section>

    <AppFooter :text="site.footer.text" />
  </div>
</template>

<script setup>
import site from '../data/site.json'
import data from '../data/fit.json'
import HeroSection from '../components/HeroSection.vue'
import AppFooter from '../components/AppFooter.vue'
</script>
