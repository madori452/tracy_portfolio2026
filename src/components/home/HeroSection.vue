<script setup>
import { computed } from 'vue'
import LayeredArt from '../LayeredArt.vue'
import { hero } from '../../data/illustrations'
import { useTheme } from '../../composables/useTheme'
import { useLocale } from '../../composables/useLocale'

const { theme } = useTheme()
const { t } = useLocale()
const base = computed(() => `/assets/hero-${theme.value}`)

// Dark-mode grid is drawn as individual 20%-opacity lines (light uses two grouped SVGs)
const darkV = [
  [131.76, 'line6'], [318.8, 'line5'], [505.83, 'line5'], [692.87, 'line5'],
  [879.9, 'line5'], [1066.93, 'line3'], [1253.97, 'line5'],
]
const darkH = [
  [68.86, 'line8'], [252.13, 'line7'], [435.41, 'line7'], [618.68, 'line7'],
]
</script>

<template>
  <section class="hero" id="top">
    <!-- 1440-wide decorative stage, centred -->
    <div class="stage" aria-hidden="true">
      <div class="glow">
        <div class="ellipse e5">
          <div class="rot"><div class="bleed"><img :src="`${base}/ellipse5.svg`" alt="" /></div></div>
        </div>
        <div class="ellipse e4">
          <div class="rot"><div class="bleed"><img :src="`${base}/ellipse4.svg`" alt="" /></div></div>
        </div>
      </div>

      <template v-if="theme === 'light'">
        <img class="grid-v" src="/assets/hero-light/grid-v.svg" alt="" />
        <div class="grid-h"><div class="grid-h-inner"><img src="/assets/hero-light/grid-h.svg" alt="" /></div></div>
      </template>
      <template v-else>
        <div v-for="[x, f] in darkV" :key="`v${x}`" class="line-v" :style="{ left: `${x}px` }">
          <img :src="`/assets/hero-dark/${f}.svg`" alt="" />
        </div>
        <div v-for="[y, f] in darkH" :key="`h${y}`" class="line-h" :style="{ top: `${y}px` }">
          <img :src="`/assets/hero-dark/${f}.svg`" alt="" />
        </div>
      </template>

      <LayeredArt
        class="art"
        :base="base"
        :theme="theme"
        :width="hero.width"
        :height="hero.height"
        :layers="hero.layers"
        :mask="hero.mask"
        clip
      />
    </div>

    <div class="content">
      <h1 class="title">Hi, I am Tracy,<br />FrontEnd Engineer</h1>
      <p class="lead">
        <template v-for="(item, i) in t('hero.lead')" :key="i">
          <template v-if="i">&nbsp;&nbsp;{{ t('hero.and') }}&nbsp;&nbsp;</template>
          <span class="num">{{ item.num }}</span>{{ item.text }}
        </template>
      </p>
      <RouterLink :to="{ path: '/', hash: '#about' }" class="cta">{{ t('hero.cta') }}</RouterLink>
    </div>

    <a href="#about" class="scroll-down">
      <img :src="`${base}/mouse.svg`" alt="" />
      <span>scroll down</span>
    </a>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  height: 652px; /* 732 − 80px nav */
  overflow: hidden;
  background: var(--c-hero-bg);
}

.stage {
  position: absolute;
  top: 0;
  left: 50%;
  width: 1440px;
  height: 100%;
  margin-left: -720px;
  pointer-events: none;
}

.stage img {
  position: absolute;
}

/* glow ellipses (Figma “bg” row: px154, gap 80, centred at y=341) */
.glow {
  position: absolute;
  inset: 0;
  opacity: 0.9;
}

.ellipse {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ellipse.e5 {
  left: 154px;
  top: 59.33px;
  width: 411.296px;
  height: 563.333px;
}

.ellipse.e4 {
  left: 645.3px;
  top: -68.08px;
  width: 773.928px;
  height: 818.156px;
}

.rot {
  position: relative;
  flex: none;
  transform: rotate(158.62deg) skewX(0.01deg);
}

.e5 .rot {
  width: 241.756px;
  height: 510.356px;
}
.e5 .bleed {
  position: absolute;
  inset: -58.78% -124.09%;
}

.e4 .rot {
  width: 575.122px;
  height: 653.489px;
}
.e4 .bleed {
  position: absolute;
  inset: -48.46% -55.06%;
}

.bleed img {
  inset: 0;
  width: 100%;
  height: 100%;
}

/* light grid */
.grid-v {
  left: 131.76px;
  top: 13px;
  width: 1122.204px;
  height: 639px;
}

.grid-h {
  position: absolute;
  left: 0;
  top: 68.86px;
  width: 1440px;
  height: 549.815px;
}

.grid-h-inner {
  position: absolute;
  left: 445.09px;
  top: -445.09px;
  width: 549.815px;
  height: 1440px;
  transform: rotate(90deg);
}

.grid-h-inner img {
  top: 0;
  bottom: 0;
  left: -0.18%;
  right: 0;
  width: 100.18%;
  height: 100%;
}

/* dark grid */
.line-v {
  position: absolute;
  top: 13px;
  width: 1px;
  height: 639px;
  opacity: 0.2;
}

.line-v img {
  /* line SVGs are horizontal; rotate them upright */
  left: -319px;
  top: 319px;
  width: 639px;
  height: 1px;
  transform: rotate(-90deg);
}

.line-h {
  position: absolute;
  left: 0;
  width: 1440px;
  height: 1px;
  opacity: 0.2;
}

.line-h img {
  top: -1px;
  left: 0;
  width: 100%;
  height: 1px;
}

.art {
  position: absolute !important;
  left: 594px;
  top: 24px;
}

/* text */
.content {
  position: relative;
  max-width: 1440px;
  margin: 0 auto;
  padding: 186px 0 0 122px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 40px;
}

.title {
  width: 532px;
  max-width: 100%;
  font-family: var(--font-en);
  font-size: 48px;
  line-height: 1.25;
  color: var(--hero-title);
  text-shadow: var(--hero-title-shadow);
}

.lead {
  font-size: 20px;
  letter-spacing: 0.4px;
  color: var(--c-text);
}

.num {
  font-size: 36px;
  letter-spacing: 0.72px;
  color: var(--hero-number);
}

.cta {
  padding: 16px 40px;
  border-radius: 40px;
  background: var(--grad-cta);
  color: #fff;
  font-weight: 700;
  font-size: 18px;
  line-height: 1.5;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(131, 30, 210, 0.3);
}

.scroll-down {
  position: absolute;
  left: 50%;
  top: 568px;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 18px;
  line-height: 1.5;
  letter-spacing: 0.36px;
  color: var(--c-primary);
  text-shadow: 6px 6px 4px rgba(0, 0, 0, 0.24);
}

.scroll-down img {
  width: 24px;
  height: 24px;
  animation: nudge 1.8s ease-in-out infinite;
}

:root[data-theme='dark'] .scroll-down span {
  background: linear-gradient(180deg, #8ec2ff 0%, #6749ff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

@keyframes nudge {
  50% {
    transform: translateY(4px);
  }
}

@media (max-width: 1200px) {
  .content {
    padding-left: var(--gutter);
  }
  .stage {
    margin-left: -620px;
  }
}

@media (max-width: 900px) {
  .hero {
    height: auto;
    padding-bottom: 380px;
  }
  .content {
    padding-top: 64px;
    padding-right: var(--gutter);
  }
  .stage {
    left: 0;
    margin-left: 0;
    width: 100%;
  }
  .art {
    left: 50% !important;
    top: auto !important;
    bottom: 40px;
    transform: translateX(-50%) scale(0.55);
    transform-origin: 50% 100%;
  }
  .ellipse,
  .scroll-down {
    display: none;
  }
}

@media (max-width: 768px) {
  .title {
    font-size: 36px;
  }
  .lead {
    font-size: 16px;
  }
  .num {
    font-size: 28px;
  }
}
</style>
