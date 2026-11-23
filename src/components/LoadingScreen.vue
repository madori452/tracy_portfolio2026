<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { appReady } from '../composables/useAppReady'

const MIN_MS = 1200 // let the code lines finish animating
const MAX_MS = 4000 // never block the page longer than this, even if images are slow

// The bar creeps toward 90% while the page loads, then completes and fades out once `window.load` fires.
const progress = ref(0) // 0–100
const visible = ref(true)

const root = document.documentElement
let loaded = document.readyState === 'complete'
let finished = false
let rafId = 0
let fallbackTimer = 0
let hideTimer = 0
const onLoad = () => (loaded = true)

function finish() {
  if (finished) return
  finished = true
  cancelAnimationFrame(rafId)
  progress.value = 100
  hideTimer = setTimeout(() => {
    visible.value = false // <Transition> fades it out, then removes it
    root.style.overflow = ''
    appReady.value = true
  }, 200)
}

function frame(now) {
  if (finished) return
  // `now` is ms since navigation start, so time before the app mounted counts too
  const done = (loaded && now >= MIN_MS) || now >= MAX_MS
  const target = done ? 100 : 90 * (1 - Math.exp(-now / 900))
  let shown = progress.value + (target - progress.value) * (done ? 0.2 : 0.1)
  if (done && 100 - shown < 0.5) shown = 100
  progress.value = shown

  if (shown < 100) rafId = requestAnimationFrame(frame)
  else finish()
}

onMounted(() => {
  root.style.overflow = 'hidden'
  if (!loaded) window.addEventListener('load', onLoad, { once: true })
  // rAF is paused in background tabs, so a plain timer guarantees the page is never stuck
  fallbackTimer = setTimeout(finish, MAX_MS + 800)
  rafId = requestAnimationFrame(frame)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(rafId)
  clearTimeout(fallbackTimer)
  clearTimeout(hideTimer)
  window.removeEventListener('load', onLoad)
  root.style.overflow = ''
})
</script>

<template>
  <Transition name="loader">
    <div v-if="visible" class="loader" role="status" aria-label="Loading">
      <div class="loader-inner" aria-hidden="true">
        <div class="loader-code"><span>const <i>tracy</i> = {</span><span>  role: 'FrontEnd Engineer',</span><span>  status: 'loading...'</span><span>};</span></div>
        <div class="loader-spinner" />
        <div class="loader-bar"><span :style="{ transform: `scaleX(${progress / 100})` }" /></div>
        <div class="loader-percent">{{ Math.floor(progress) }}%</div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.loader {
  --ld-bg: #f2f2f2;
  --ld-text: #831ed2;
  --ld-alt: #6749ff;
  --ld-track: #e2dbe9;
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--ld-bg);
}

:root[data-theme='dark'] .loader {
  --ld-bg: #0a0e27;
  --ld-text: #c084fc;
  --ld-alt: #8ec2ff;
  --ld-track: #2a2550;
}

.loader-leave-active {
  transition: opacity 0.5s ease;
}
.loader-leave-to {
  opacity: 0;
}

.loader-inner {
  text-align: center;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  color: var(--ld-text);
}

.loader-code {
  margin-bottom: 32px;
  font-size: 18px;
  line-height: 1.7;
  text-align: left;
  white-space: pre;
}

.loader-code span {
  display: block;
  opacity: 0;
  transform: translateY(16px);
  animation: ld-line 0.5s ease forwards;
}
.loader-code span:nth-child(2) {
  animation-delay: 0.2s;
}
.loader-code span:nth-child(3) {
  animation-delay: 0.4s;
}
.loader-code span:nth-child(4) {
  animation-delay: 0.6s;
}

.loader-code i {
  font-style: normal;
  color: var(--ld-alt);
}

.loader-spinner {
  width: 52px;
  height: 52px;
  margin: 0 auto;
  border: 3px solid var(--ld-track);
  border-top-color: var(--ld-text);
  border-right-color: var(--ld-alt);
  border-radius: 50%;
  animation: ld-spin 1s linear infinite;
}

.loader-bar {
  width: 200px;
  height: 4px;
  margin: 32px auto 14px;
  border-radius: 2px;
  background: var(--ld-track);
  overflow: hidden;
}

.loader-bar span {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, var(--ld-text), var(--ld-alt));
  transform: scaleX(0);
  transform-origin: left;
}

.loader-percent {
  font-size: 15px;
}

@keyframes ld-line {
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes ld-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .loader-code span {
    animation: none;
    opacity: 1;
    transform: none;
  }
  .loader-spinner {
    animation-duration: 3s;
  }
}
</style>
