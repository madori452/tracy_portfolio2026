<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useLocale } from "../../composables/useLocale";

const { t } = useLocale();

// Rail dots sit at the Figma y-positions (rail is 812px tall) so they line up with the cards.
// Pulse ripple ref: madori452.github.io/2022_web (Experience timeline).
const RAIL_H = 812;
const DRAW_S = 1.6; // seconds for the line to draw top → bottom
const dots = [70, 367, 645].map((y) => ({
  style: { top: `${y}px`, "--dot-delay": `${0.1 + (y / RAIL_H) * DRAW_S}s` },
}));

// The rail animates once it scrolls into view
const rail = ref(null);
const inView = ref(false);
let observer;
onMounted(() => {
  observer = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      inView.value = true;
      observer.disconnect();
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
  );
  observer.observe(rail.value);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <section class="experience" id="experience">
    <div class="container inner">
      <h2 v-reveal="'down'" class="section-title">Experience</h2>
      <div class="timeline">
        <div ref="rail" class="rail" :class="{ in: inView }" aria-hidden="true">
          <span class="rail-line" />
          <span
            v-for="(dot, i) in dots"
            :key="i"
            class="dot"
            :style="dot.style"
          >
            <!-- only the first (current) job pulses -->
            <template v-if="i === 0">
              <span class="ripple" />
              <span class="ripple" />
            </template>
          </span>
        </div>
        <ol class="cards">
          <li
            v-for="(job, i) in t('experience')"
            :key="job.title"
            v-reveal="{ from: 'left', delay: 0.1 + i * 0.15 }"
            class="card"
          >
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
  position: relative;
  width: 48px;
  height: 812px;
  flex-shrink: 0;
}

/* gradient line (same stops as the Figma timeline), drawn top → bottom */
.rail-line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 22px;
  width: 3px;
  background: linear-gradient(
    to bottom,
    rgba(103, 73, 255, 0) 0%,
    rgba(126, 148, 255, 0.9) 26%,
    rgba(150, 223, 255, 0.9) 74%,
    rgba(150, 223, 255, 0) 100%
  );
  transform: scaleY(0);
  transform-origin: top;
}

.rail.in .rail-line {
  transform: none;
  transition: transform 1.6s cubic-bezier(0.65, 0, 0.35, 1) 0.1s;
}

/* dots pop in as the line reaches them, then keep pulsing */
.dot {
  position: absolute;
  left: 15px;
  width: 16px;
  height: 16px;
  margin-top: -12px;
  border-radius: 50%;
  background: var(--c-primary-soft);
  transform: scale(0);
}

.rail.in .dot {
  animation: dot-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) var(--dot-delay)
    forwards;
}

.ripple {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--c-primary-soft);
  opacity: 0;
}

.rail.in .ripple {
  animation: dot-pulse 2s linear calc(var(--dot-delay) + 0.4s) infinite;
}

.rail.in .ripple + .ripple {
  animation-delay: calc(var(--dot-delay) + 0.9s);
}

@keyframes dot-pop {
  to {
    transform: none;
  }
}

@keyframes dot-pulse {
  0% {
    transform: scale(0.5);
    opacity: 0;
  }
  20% {
    opacity: 0.35;
  }
  70% {
    opacity: 0.12;
  }
  100% {
    transform: scale(3);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rail-line,
  .dot {
    transform: none;
  }
  .rail.in :is(.rail-line, .dot, .ripple) {
    transition: none;
    animation: none;
  }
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
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.card:hover {
  transform: translateX(6px);
  border-color: var(--c-accent);
  box-shadow: 0 8px 24px rgba(131, 30, 210, 0.12);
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
