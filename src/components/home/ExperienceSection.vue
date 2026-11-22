<script setup>
import { useLocale } from '../../composables/useLocale'

const { t } = useLocale()
</script>

<template>
  <section class="experience" id="experience">
    <div class="container inner">
      <h2 class="section-title">Experience</h2>
      <div class="timeline">
        <img class="rail" src="/assets/about/timeline.svg" alt="" aria-hidden="true" />
        <ol class="cards">
          <li v-for="job in t('experience')" :key="job.title" class="card">
            <h3 class="card-title">{{ job.title }}</h3>
            <p v-for="line in job.lines" :key="line" class="line">{{ line }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experience {
  padding: 100px 0;
  background: var(--c-bg);
}

.inner {
  display: flex;
  flex-direction: column;
  gap: 60px;
}

.timeline {
  display: flex;
  align-items: center;
  gap: 46px;
}

.rail {
  width: 48px;
  height: 812px;
  flex-shrink: 0;
}

/* cards sit at the Figma offsets (0 / 302 / 565.5) so they line up with the rail's dots */
.cards {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
  width: 1060px;
  max-width: 100%;
}

.card {
  grid-area: 1 / 1;
  padding: 32px;
  border: 1px solid var(--c-border);
  border-radius: 12px;
  background: var(--c-surface);
  display: flex;
  flex-direction: column;
  gap: 0;
  align-self: start;
}

.card:nth-child(2) {
  margin-top: 302px;
}

.card:nth-child(3) {
  margin-top: 565.5px;
}

.card-title {
  margin-bottom: 16px;
  font-size: 20px;
  line-height: 1.5;
}

.line {
  font-size: 18px;
  line-height: 1.75;
}

@media (max-width: 1200px) {
  .rail {
    display: none;
  }
  .cards {
    gap: 24px;
  }
  .card {
    grid-area: auto;
    margin-top: 0 !important;
    position: relative;
    border-left: 4px solid var(--c-primary-soft);
  }
}

@media (max-width: 768px) {
  .experience {
    padding: 72px 0;
  }
  .card {
    padding: 24px 20px;
  }
  .line {
    font-size: 16px;
  }
}
</style>
