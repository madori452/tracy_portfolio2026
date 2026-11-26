<script setup>
import { computed, ref, watch, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import DeviceMockup from '../components/DeviceMockup.vue'
import PromptModal from '../components/PromptModal.vue'
import { getNeighbours, getProject } from '../data/projects'
import { useTheme } from '../composables/useTheme'
import { useLocale } from '../composables/useLocale'

const props = defineProps({ slug: { type: String, required: true } })
const router = useRouter()
const { theme } = useTheme()
const { locale, t } = useLocale()

const project = computed(() => getProject(props.slug, locale.value))
const page = computed(() => project.value?.page)
const nav = computed(() => getNeighbours(props.slug, locale.value))
const pad = (n) => String(n).padStart(2, '0')
const lines = (v) => (Array.isArray(v) ? v : [v])

const cover = computed(() =>
  theme.value === 'dark'
    ? `/assets/projects/cover-${page.value.cover}-dark.png`
    : `/assets/projects/cover-${page.value.cover}.png`,
)

// Front-end projects are internal / client systems, so their screens are mockups
const isMockup = computed(() => project.value?.category === 'frontend')

// 「完整Prompt」modal；換作品頁時關閉
const promptOpen = ref(false)
watch(() => props.slug, () => (promptOpen.value = false))

const backLink = computed(() => ({
  name: 'home',
  hash: '#works',
  query: { tab: project.value.category },
}))

watchEffect(() => {
  if (!project.value) router.replace({ name: 'home' })
  else document.title = `${page.value.title.join(locale.value === 'en' ? ' ' : '')} | Tracy`
})
</script>

<template>
  <!-- keyed by slug so prev / next re-mounts the page and replays the reveals -->
  <article v-if="project" :key="slug" class="project">
    <!-- Intro / cover -->
    <header class="intro">
      <img v-reveal="{ from: 'fade', duration: 1.2 }" class="intro-cover" :src="cover" alt="" />
      <div class="intro-inner">
        <RouterLink v-reveal="'fade'" :to="backLink" class="back">
          <img :src="`/assets/projects/arrow-left${theme === 'dark' ? '-dark' : ''}.svg`" alt="" />
          {{ t('project.back') }}
        </RouterLink>
        <h1 v-reveal class="title">
          <span v-for="t in page.title" :key="t" class="title-line">{{ t }}</span>
        </h1>
        <p v-reveal="{ delay: 0.15 }" class="subtitle">{{ page.subtitle }}</p>
      </div>
    </header>

    <!-- Technology -->
    <section class="band surface">
      <div v-reveal class="wrap split">
        <h2 class="h2 label">Technology</h2>
        <dl class="tech">
          <div v-for="[k, v] in page.tech" :key="k" class="tech-row">
            <dt>{{ k }}</dt>
            <dd>{{ v }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Overview -->
    <section class="band">
      <div v-reveal class="wrap split overview">
        <h2 class="h2 label">Overview</h2>
        <div class="body-lg">
          <p v-for="p in page.overview" :key="p">{{ p }}</p>
        </div>
      </div>
    </section>

    <!-- Solution -->
    <section class="band surface">
      <div class="wrap solution">
        <h2 v-reveal class="h2">Solution</h2>
        <p v-reveal="{ delay: 0.1 }" class="sol-heading">{{ page.solution.heading }}</p>

        <div class="sol-body" :class="page.solution.layout">
          <figure
            v-if="page.solution.layout === 'device-side'"
            v-reveal="{ from: 'scale', delay: 0.15 }"
            class="device-figure side-device"
          >
            <DeviceMockup v-bind="page.solution.device" :alt="`${page.title.join(' ')} ${t('project.screenAlt')}`" />
            <figcaption v-if="isMockup" class="mock-note">{{ t('project.mockupNote') }}</figcaption>
          </figure>

          <ol
            class="steps"
            :class="[page.solution.layout, { above: page.solution.numberAbove }]"
            :style="page.solution.gap ? { gap: `${page.solution.gap}px` } : null"
          >
            <li
              v-for="(s, i) in page.solution.steps"
              :key="i"
              v-reveal="{ delay: i * 0.12 }"
              class="step"
            >
              <div class="step-head">
                <span class="step-num">{{ pad(i + 1) }}</span>
                <span class="step-line" />
              </div>
              <h3 class="step-title">
                <span v-for="t in s.title" :key="t" class="title-line">{{ t }}</span>
              </h3>
              <div class="step-body" :class="{ small: s.small }">
                <p v-for="b in lines(s.body)" :key="b">{{ b }}</p>
              </div>
            </li>
          </ol>
        </div>

        <figure
          v-if="page.solution.layout !== 'device-side' && page.solution.device"
          v-reveal="'scale'"
          class="device-figure showcase"
        >
          <DeviceMockup
            class="big-device"
            v-bind="page.solution.device"
            :style="{ maxWidth: `${page.solution.device.width}px` }"
            :alt="`${page.title.join(' ')} ${t('project.screenAlt')}`"
          />
          <figcaption v-if="isMockup" class="mock-note">{{ t('project.mockupNote') }}</figcaption>
        </figure>

        <div v-if="page.solution.threads" v-reveal class="threads">
          <div class="threads-shot">
            <img :src="page.solution.threads.src" :alt="t('project.threadsAlt')" loading="lazy" />
          </div>
          <button
            v-if="page.solution.threads.prompt"
            type="button"
            class="btn-outline prompt-btn"
            aria-haspopup="dialog"
            @click="promptOpen = true"
          >
            {{ page.solution.threads.promptLabel }}
          </button>
          <PromptModal
            v-if="page.solution.threads.prompt"
            :open="promptOpen"
            :prompt="page.solution.threads.prompt"
            @close="promptOpen = false"
          />
        </div>
      </div>
    </section>

    <!-- Results (optional) -->
    <section v-if="page.results" class="band">
      <div class="wrap results">
        <h2 v-reveal class="h2">Results</h2>
        <p v-reveal="{ delay: 0.1 }" class="sol-heading regular">{{ page.results.heading }}</p>
        <p v-reveal="{ delay: 0.15 }" class="note">{{ page.results.note }}</p>
        <dl class="stats">
          <div v-for="([n, l], i) in page.results.stats" :key="l" v-reveal="{ delay: 0.2 + i * 0.12 }" class="stat">
            <dt v-count-up class="stat-num">{{ n }}</dt>
            <dd class="stat-label">{{ l }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Learnings (optional) -->
    <section v-if="page.learnings" class="band surface">
      <div v-reveal class="wrap split top">
        <h2 class="h2 label">Learnings</h2>
        <div class="body-lg">
          <p v-for="l in page.learnings" :key="l">{{ l }}</p>
        </div>
      </div>
    </section>

    <!-- Previous / next -->
    <nav v-reveal="'fade'" class="pager" :aria-label="t('project.pager')">
      <RouterLink :to="{ name: 'project', params: { slug: nav.prev.slug } }" class="pager-link">
        <span class="pager-hint">{{ t('project.prev') }}</span>
        <span class="pager-title">{{ nav.prev.navTitle }}</span>
      </RouterLink>
      <RouterLink :to="{ name: 'project', params: { slug: nav.next.slug } }" class="pager-link next">
        <span class="pager-hint">{{ t('project.next') }}</span>
        <span class="pager-title">{{ nav.next.navTitle }}</span>
      </RouterLink>
    </nav>
  </article>
</template>

<style scoped>
.project {
  background: var(--c-bg);
}

.wrap {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 120px;
}

.band {
  padding: 56px 0 96px;
  background: var(--c-bg);
}

.band.surface {
  padding: 72px 0;
  background: var(--c-surface);
}

.title-line {
  display: block;
}

/* ── Intro ─────────────────────────────── */
.intro {
  position: relative;
  height: 360px;
  overflow: hidden;
}

.intro-cover {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.8;
}

:root[data-theme='dark'] .intro-cover {
  opacity: 1;
}

.intro-inner {
  position: relative;
  max-width: 1440px;
  margin: 0 auto;
  padding: 48px 120px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.back {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  line-height: 1.45;
  color: var(--c-primary);
}

:root[data-theme='dark'] .back {
  color: #fff;
}

.back img {
  width: 18px;
  height: 18px;
  transition: transform 0.2s ease;
}

.back:hover img {
  transform: translateX(-4px);
}

.title {
  margin-top: 32px;
  max-width: 900px;
  font-size: 40px;
  line-height: 1.45;
  color: var(--c-text);
}

.subtitle {
  margin-top: 16px;
  font-size: 23px;
  line-height: 1.45;
  white-space: pre-wrap;
  color: var(--c-text);
}

/* ── Shared ─────────────────────────────── */
.h2 {
  font-family: var(--font-en);
  font-size: 36px;
  line-height: 1.3;
  color: var(--c-accent);
}

.split {
  display: flex;
  align-items: center;
  gap: 80px;
}

.split.top {
  align-items: flex-start;
}

.label {
  width: 330px;
  flex-shrink: 0;
}

.body-lg {
  flex: 1;
  font-size: 18px;
  line-height: 1.75;
  letter-spacing: 0.36px;
}

/* ── Technology ─────────────────────────── */
.band.surface:has(.tech) {
  padding: 32px 0;
}

.tech {
  flex: 1;
  margin: 0;
}

.tech-row {
  display: flex;
  gap: 32px;
  padding: 18px 0;
  font-size: 16px;
  line-height: 1.6;
}

.tech-row + .tech-row {
  border-top: 1px solid var(--c-divider);
}

.tech-row dt {
  width: 130px;
  flex-shrink: 0;
}

.tech-row dd {
  margin: 0;
  flex: 1;
}

/* ── Solution ─────────────────────────── */
.solution {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.sol-heading {
  font-weight: 700;
  font-size: 24px;
  line-height: 1.5;
}

.sol-heading.regular {
  font-weight: 400;
  letter-spacing: 0.48px;
}

.sol-body.device-side {
  display: flex;
  align-items: center;
  gap: 98px;
}

.side-device {
  width: 237.7px !important;
  flex-shrink: 0;
}

.steps {
  margin: 0;
  padding: 0;
  list-style: none;
  flex: 1;
}

.steps.device-side {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.steps.columns {
  display: flex;
  gap: 40px;
}

.steps.columns .step {
  flex: 1;
  min-width: 0;
}

.steps.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
}

.step {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.step-head {
  display: flex;
  align-items: center;
  gap: 16px;
}

.step-num {
  font-family: var(--font-en);
  font-weight: 700;
  font-size: 24px;
  line-height: 1.5;
}

.step-line {
  flex: 1;
  height: 1px;
  background: var(--c-divider);
}

/* Claude page: number above a full-width divider */
.steps.above .step {
  gap: 12px;
}
.steps.above .step-head {
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
}
.steps.above .step-line {
  flex: none;
  opacity: 0.6;
}

.step-title {
  font-size: 20px;
  line-height: 1.5;
}

.steps.columns .step-title {
  line-height: 1.3;
}

.step-body {
  font-size: 18px;
  line-height: 1.75;
}

.step-body.small {
  font-size: 16px;
  line-height: 1.95;
}

.device-figure {
  margin: 0;
}

.showcase {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px 0 16px;
}

/* “此為重新設計去識別化圖片…” under the front-end projects' device mockups */
.mock-note {
  margin-top: 16px;
  font-size: 14px;
  line-height: 1.5;
  color: var(--c-text-muted);
  text-align: center;
}

.big-device {
  width: 100% !important;
}

.threads {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 64px;
  padding-top: 24px;
}

.threads-shot {
  position: relative;
  width: 600px;
  max-width: 100%;
  aspect-ratio: 600 / 533;
  border: 2px solid #d6c9e5;
  border-radius: 20px;
  overflow: hidden;
}

.threads-shot img {
  position: absolute;
  left: -3.9%;
  top: -2.33%;
  width: 109.01%;
  height: 102.33%;
}

.prompt-btn {
  width: 402px;
  max-width: 100%;
}

/* ── Results ─────────────────────────── */
.band:has(.results) {
  padding: 72px 0;
}

.results {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.note {
  margin-top: -16px;
  font-size: 14px;
  line-height: 33px;
  letter-spacing: 0.28px;
}

.stats {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 24px 64px;
}

.stat-num {
  font-family: var(--font-en);
  font-weight: 700;
  font-size: 40px;
  line-height: 1.3;
  color: var(--c-accent);
}

.stat-label {
  margin: 8px 0 0;
  font-size: 16px;
  line-height: 33px;
}

/* ── Pager ─────────────────────────── */
.pager {
  max-width: 1440px;
  margin: 0 auto;
  padding: 40px 120px;
  display: flex;
  justify-content: space-between;
  gap: 32px;
  background: var(--c-bg);
}

.pager-link {
  display: flex;
  flex-direction: column;
  gap: 12px;
  line-height: 1.5;
}

.pager-link.next {
  align-items: flex-end;
  text-align: right;
}

.pager-hint {
  font-size: 14px;
  color: var(--c-text-muted);
}

.pager-title {
  font-weight: 700;
  font-size: 22px;
  color: var(--c-accent);
}

.pager-link:hover .pager-title {
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* ── Responsive ─────────────────────────── */
@media (max-width: 1200px) {
  .wrap,
  .intro-inner,
  .pager {
    padding-left: var(--gutter);
    padding-right: var(--gutter);
  }
  .label {
    width: 220px;
  }
  .split {
    gap: 40px;
  }
  .steps.columns {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 900px) {
  .intro {
    height: auto;
    min-height: 280px;
  }
  .title {
    font-size: 30px;
  }
  .subtitle {
    font-size: 18px;
  }
  .split {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }
  .label {
    width: auto;
  }
  .h2 {
    font-size: 30px;
  }
  .sol-body.device-side {
    flex-direction: column;
    gap: 40px;
  }
  .steps.columns,
  .steps.grid {
    grid-template-columns: 1fr;
  }
  .threads {
    flex-direction: column;
    gap: 32px;
  }
  .band,
  .band.surface {
    padding: 56px 0;
  }
  .body-lg,
  .step-body {
    font-size: 16px;
  }
  .pager {
    flex-direction: column;
  }
}
</style>
