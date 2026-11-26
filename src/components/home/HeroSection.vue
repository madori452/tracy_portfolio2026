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

// 插圖路面上的流線（參考 Vercel Frontend Cloud）：光束沿底圖 union.svg 的白色路面中心線流動，
// 在路口以圓角轉彎。座標直接用 union.svg 的座標系（union 在插圖內位於 -639, -354），
// 插圖可見範圍為 x 639–1426、y 354–987。
// 路面中心線（由 union.svg 兩側邊線取中點算出）：
//  主幹道  y = 12 + 0.5345x（左上 → 右下）
//  右斜道  y = 1285.5 − 0.507x（螢幕後方，右上 → 左下）
//  左斜道  y = 1079 − 0.507x（Figma 下方）
//  下方道  (667, 741) → (1518, 1150)（斜率 0.487）
const FLOW_VIEWBOX = `639 354 ${hero.width} ${hero.height}`
const J = {
  mainL: [639, 353.5], // 主幹道左端
  mainR: [1426, 774.2], // 主幹道右端
  mainS3: [1024.5, 559.6], // 主幹道 × 左斜道
  mainS2: [1222.6, 665.5], // 主幹道 × 右斜道
  s2R: [1426, 562.5], // 右斜道右上端
  s2C: [878, 840], // 右斜道 × 下方道
  s3L: [639, 755], // 左斜道左下端（插圖左邊界）
  s3C: [667, 741], // 左斜道 × 下方道
  cR: [1183, 987], // 下方道右下端（插圖底邊）
}
// 底線：路網每段只畫一次
const flowBase = [
  [J.mainL, J.mainR],
  [J.s2R, J.s2C],
  [J.mainS3, J.s3L],
  [J.s3C, J.cR],
]
// 光束路徑：沿路網串接，經過路口時轉彎
const flowRoutes = [
  [J.mainL, J.mainR],
  [J.s2R, J.s2C, J.cR],
  [J.mainL, J.mainS3, J.s3C, J.s2C, J.cR],
  [J.s3L, J.mainS3, J.mainS2, J.s2R],
  [J.s2R, J.mainS2, J.mainL],
  [J.cR, J.s3C, J.mainS3, J.mainS2, J.mainR],
]

// 折線 → 圓角 path
function roundPath(pts, r = 14) {
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < pts.length - 1; i++) {
    const [p0, p1, p2] = [pts[i - 1], pts[i], pts[i + 1]]
    const cut = (from, to) => {
      const len = Math.hypot(to[0] - from[0], to[1] - from[1])
      return [from[0] + ((to[0] - from[0]) * r) / len, from[1] + ((to[1] - from[1]) * r) / len]
    }
    const [ax, ay] = cut(p1, p0)
    const [bx, by] = cut(p1, p2)
    d += ` L${ax} ${ay} Q${p1[0]} ${p1[1]} ${bx} ${by}`
  }
  const last = pts[pts.length - 1]
  return `${d} L${last[0]} ${last[1]}`
}

const flowLines = flowBase.map((pts) => roundPath(pts))
const flows = flowRoutes.map((pts, i) => {
  const dur = 4 + Math.random() * 3
  return {
    d: roundPath(pts),
    style: {
      animationDuration: `${dur}s`,
      animationDelay: `${-Math.random() * dur}s`,
    },
    alt: i % 2, // 交錯兩種光束長度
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


      <LayeredArt
        class="art"
        :base="base"
        :theme="theme"
        :width="hero.width"
        :height="hero.height"
        :layers="hero.layers"
        :mask="hero.mask"
        :slot-after="0"
        clip
      >
        <svg class="flow" :viewBox="FLOW_VIEWBOX" fill="none">
          <defs>
            <linearGradient id="hero-flow-grad" gradientUnits="userSpaceOnUse" x1="639" y1="354" x2="1426" y2="987">
              <stop offset="0" stop-color="var(--hero-flow-a)" />
              <stop offset="1" stop-color="var(--hero-flow-b)" />
            </linearGradient>
          </defs>
          <path v-for="(d, i) in flowLines" :key="`l${i}`" class="flow-line" :d="d" />
          <g class="flow-beams">
            <path
              v-for="(f, i) in flows"
              :key="`b${i}`"
              class="flow-beam"
              :class="{ alt: f.alt }"
              :d="f.d"
              pathLength="1"
              :style="f.style"
            />
          </g>
        </svg>
      </LayeredArt>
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

/* 路面上的流線（在 LayeredArt 內，位於 union 路面之上、物件之下；隨插圖一起進場與縮放） */
.flow {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.flow-line {
  stroke: var(--hero-flow-line);
  stroke-width: 1;
}

.flow-beams {
  filter: drop-shadow(0 0 4px var(--hero-flow-a));
}

/* pathLength=1：dasharray 0.14 = 光束長度，dashoffset 從 1.14 → 0 沿走線方向流動 */
.flow-beam {
  stroke: url(#hero-flow-grad);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-dasharray: 0.14 1;
  stroke-dashoffset: 1.14;
  animation: flow-beam 5s cubic-bezier(0.45, 0, 0.55, 1) infinite;
}

.flow-beam.alt {
  stroke-dasharray: 0.08 1;
  stroke-width: 1.2;
}

@keyframes flow-beam {
  0% {
    stroke-dashoffset: 1.14;
    opacity: 0;
  }
  15% {
    opacity: 1;
  }
  85% {
    opacity: 1;
  }
  100% {
    stroke-dashoffset: 0;
    opacity: 0;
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
  .flow-beam {
    animation: none;
    opacity: 0;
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
