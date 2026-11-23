<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import LayeredArt from '../LayeredArt.vue'
import { hero } from '../../data/illustrations'
import { useTheme } from '../../composables/useTheme'
import { useLocale } from '../../composables/useLocale'
import { appReady } from '../../composables/useAppReady'

const { theme } = useTheme()
const { t, isEn } = useLocale()
const base = computed(() => `/assets/hero-${theme.value}`)

// Typewriter title. Untyped characters stay in the layout (hidden) so nothing shifts.
const titleLines = ['Hi, I am Tracy,', 'FrontEnd Engineer']
const total = titleLines.join('').length
const typed = ref(0)
const typingDone = computed(() => typed.value >= total)
let timer = null

// characters of line i that are already typed
const shown = (i) => {
  const before = titleLines.slice(0, i).join('').length
  return Math.max(0, Math.min(titleLines[i].length, typed.value - before))
}
// the cursor sits on the line currently being typed (last line once finished)
const cursorLine = computed(() => {
  let n = typed.value
  for (let i = 0; i < titleLines.length; i++) {
    if (n < titleLines[i].length || i === titleLines.length - 1) return i
    n -= titleLines[i].length
  }
  return 0
})

function startTyping() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typed.value = total
    return
  }
  const tick = () => {
    typed.value++
    if (typed.value >= total) return
    // brief pause at the end of each line
    const atLineEnd = titleLines.some((_, i) => typed.value === titleLines.slice(0, i + 1).join('').length)
    timer = setTimeout(tick, atLineEnd ? 250 : 40 + Math.random() * 30)
  }
  timer = setTimeout(tick, 300)
}

// Wait for the loading screen to clear (immediate when coming back from another page)
onMounted(() => {
  if (appReady.value) startTyping()
  else watch(appReady, (ready) => ready && startTyping(), { once: true })
})
onBeforeUnmount(() => clearTimeout(timer))

// Floating code symbols (background animation, ref: codepen.io/Kan3an/pen/qEZzbom).
// Random start/speed per symbol; negative delays so they're already drifting on load.
const SYMBOLS = ['{', '}', '[', ']', '(', ')', '<', '>', '/', '*', '=', '+', ';', ':', '&', '|', '%', '$', '#', '@']
const particles = Array.from({ length: 20 }, () => {
  const dur = 10 + Math.random() * 10
  return {
    char: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    style: {
      left: `${Math.random() * 100}%`,
      animationDuration: `${dur}s`,
      animationDelay: `${-Math.random() * dur}s`,
    },
  }
})
</script>

<template>
  <section class="hero" :class="{ in: appReady, typed: typingDone }" id="top">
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

      <!-- moving grid: same spacing / colour as the Figma grid, drifts one cell per loop -->
      <div class="grid"><div class="grid-move" /></div>

      <div class="particles">
        <span v-for="(p, i) in particles" :key="i" class="particle" :style="p.style">{{ p.char }}</span>
      </div>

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
      <h1 class="title" :aria-label="titleLines.join(' ')">
        <span v-for="(line, i) in titleLines" :key="i" class="type-line" aria-hidden="true">
          {{ line.slice(0, shown(i)) }}<span v-if="cursorLine === i" class="cursor" :class="{ done: typingDone }" /><span class="untyped">{{ line.slice(shown(i)) }}</span>
        </span>
      </h1>
      <!-- English is much longer: .lead-en narrows it and breaks after “&” (each item stays whole) -->
      <p class="lead" :class="{ 'lead-en': isEn }">
        <template v-for="(item, i) in t('hero.lead')" :key="i">
          <!-- EN: a plain space after “&” is the line-break point and collapses, so line 2 isn't indented -->
          <template v-if="i && isEn">&nbsp;&nbsp;{{ `${t('hero.and')} ` }}</template>
          <template v-else-if="i">&nbsp;&nbsp;{{ t('hero.and') }}&nbsp;&nbsp;</template>
          <span class="lead-item"><span class="num">{{ item.num }}</span>{{ item.text }}</span>
        </template>
      </p>
      <RouterLink :to="{ name: 'home', hash: '#about' }" class="cta">{{ t('hero.cta') }}</RouterLink>
    </div>

    <RouterLink :to="{ name: 'home', hash: '#about' }" class="scroll-down">
      <img :src="`${base}/mouse.svg`" alt="" />
      <span>scroll down</span>
    </RouterLink>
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

/* entrance (after the loader): illustration and scroll hint;
   lead and button fade in once the typewriter title has finished */
.hero:not(.in) :is(.art, .scroll-down),
.hero:not(.typed) :is(.lead, .cta) {
  opacity: 0;
}

.hero.in .art {
  animation: hero-in-art 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}

.hero.typed .lead {
  animation: hero-in-up 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s backwards;
}

.hero.typed .cta {
  animation: hero-in-pop 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s backwards;
}

.hero.in .scroll-down {
  animation: hero-in-fade 1s ease 1.6s backwards;
}

@keyframes hero-in-art {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.96);
  }
}

@keyframes hero-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
}

@keyframes hero-in-pop {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
}

@keyframes hero-in-fade {
  from {
    opacity: 0;
  }
}

/* typewriter title */
.type-line {
  display: block;
  white-space: pre;
}

.untyped {
  visibility: hidden;
}

.cursor {
  display: inline-block;
  width: 3px;
  height: 0.9em;
  margin: 0 2px -0.08em;
  border-radius: 2px;
  background: var(--hero-number);
  text-shadow: none;
}

/* blink only once typing has finished (solid while typing reads better) */
.cursor.done {
  animation: cursor-blink 1s steps(1) infinite;
}

@keyframes cursor-blink {
  50% {
    opacity: 0;
  }
}

/* moving grid — cell size and first-line offset match the Figma grid (x 131.76, y 68.86) */
.grid {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.grid-move {
  --cell-x: 187.035px;
  --cell-y: 183.273px;
  position: absolute;
  /* one extra cell on the top/left so the drift never shows an edge */
  top: calc(-1 * var(--cell-y));
  left: calc(-1 * var(--cell-x));
  right: 0;
  bottom: 0;
  background-image:
    linear-gradient(90deg, var(--hero-grid) 1px, transparent 1px),
    linear-gradient(var(--hero-grid) 1px, transparent 1px);
  background-size: var(--cell-x) var(--cell-y);
  background-position: calc(131.76px + var(--cell-x)) calc(68.86px + var(--cell-y));
  animation: grid-drift 20s linear infinite;
  will-change: transform;
}

@keyframes grid-drift {
  to {
    transform: translate(var(--cell-x), var(--cell-y));
  }
}

/* floating code symbols */
.particles {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.particle {
  position: absolute;
  top: 0;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 24px;
  line-height: 1;
  color: var(--hero-number);
  opacity: 0;
  animation: particle-float 15s ease-in-out infinite;
  will-change: transform, opacity;
}

/* rise from below the hero to the top, then sink back */
@keyframes particle-float {
  0%,
  100% {
    transform: translateY(680px) rotate(0deg);
    opacity: 0;
  }
  10%,
  90% {
    opacity: 0.12;
  }
  50% {
    transform: translateY(-40px) rotate(180deg);
    opacity: 0.22;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero :is(.art, .lead, .cta, .scroll-down) {
    opacity: 1 !important;
    animation: none !important;
  }
  .cursor.done {
    animation: none;
  }
  .grid-move {
    animation: none;
  }
  .particles {
    display: none;
  }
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

.lead-en {
  max-width: 420px; /* keeps clear of the illustration (starts ~420px right of the text) */
  line-height: 1.5;
}

.lead-en .lead-item {
  white-space: nowrap;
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
