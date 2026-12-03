<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useLocale } from "../../composables/useLocale";

const { t } = useLocale();

// 時間軸圓點依卡片實際位置計算（對齊每張卡片標題），卡片數量變動時不用手動調座標。
// Pulse ripple ref: madori452.github.io/2022_web (Experience timeline).
const DOT_Y = 70; // 圓點距離卡片頂端的距離（Figma 數值）
const DRAW_S = 1.6; // seconds for the line to draw top → bottom
const list = ref(null);
const railH = ref(812);
const dots = ref([]);
function layoutDots() {
  const el = list.value;
  if (!el) return;
  railH.value = el.offsetHeight;
  dots.value = [...el.children].map((card) => {
    const y = card.offsetTop + DOT_Y;
    return {
      style: {
        top: `${y}px`,
        "--dot-delay": `${0.1 + (y / railH.value) * DRAW_S}s`,
      },
    };
  });
}

// 手機版橫向滑動：依捲動位置算出目前停在哪張卡片，給下方的點點用
const active = ref(0);
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const el = list.value;
    if (!el) return;
    const cards = [...el.children];
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    cards.forEach((card, i) => {
      const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
      const bd = Math.abs(
        cards[best].offsetLeft + cards[best].offsetWidth / 2 - center,
      );
      if (d < bd) best = i;
    });
    // 滑到最右邊時最後一張可能無法置中，直接視為最後一張
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) {
      best = cards.length - 1;
    }
    active.value = best;
  });
}

function goTo(i) {
  const el = list.value;
  const card = el?.children[i];
  if (!card) return;
  el.scrollTo({
    left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2,
    behavior: "smooth",
  });
}

// The rail animates once it scrolls into view
const rail = ref(null);
const inView = ref(false);
let observer;
let resizer;
onMounted(() => {
  layoutDots();
  resizer = new ResizeObserver(layoutDots);
  resizer.observe(list.value);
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
onBeforeUnmount(() => {
  observer?.disconnect();
  resizer?.disconnect();
});
</script>

<template>
  <section class="experience" id="experience">
    <div class="container inner">
      <h2 v-reveal="'down'" class="section-title">Experience</h2>
      <div class="timeline">
        <div
          ref="rail"
          class="rail"
          :class="{ in: inView }"
          :style="{ height: `${railH}px` }"
          aria-hidden="true"
        >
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
        <ol ref="list" class="cards" @scroll.passive="onScroll">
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
      <!-- 手機版才顯示：目前滑到第幾張 -->
      <div class="pager" role="group" :aria-label="t('nav.experiencePager')">
        <button
          v-for="(job, i) in t('experience')"
          :key="job.title"
          class="pager-dot"
          :class="{ current: active === i }"
          :aria-label="job.title"
          :aria-current="active === i ? 'true' : undefined"
          @click="goTo(i)"
        />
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
  align-items: flex-start;
  gap: 46px;
}

.rail {
  position: relative;
  width: 48px;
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

/* 卡片依序排列，時間軸圓點由 layoutDots() 依卡片位置對齊 */
.cards {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 60px;
  margin: 0;
  padding: 0;
  list-style: none;
  width: 1060px;
  max-width: 100%;
}

.card {
  padding: 32px;
  border: 1px solid var(--c-border);
  border-radius: 12px;
  background: var(--c-surface);
  display: flex;
  flex-direction: column;
  gap: 0;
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
    position: relative;
    border-left: 4px solid var(--c-primary-soft);
  }
}

.pager {
  display: none;
}

/* 手機版：卡片改成橫向滑動，一次停一張，右側露出下一張提示可以滑 */
@media (max-width: 768px) {
  .experience {
    padding: 52px 0;
  }
  .inner {
    gap: 32px;
  }
  .cards {
    flex-direction: row;
    gap: 16px;
    width: auto;
    max-width: none;
    margin: 0 calc(var(--gutter) * -1);
    padding: 4px var(--gutter) 8px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding: 0 var(--gutter);
    overscroll-behavior-x: contain;
    scrollbar-width: none;
  }
  .cards::-webkit-scrollbar {
    display: none;
  }
  .timeline {
    display: block;
  }
  /* v-reveal 是依「進入視窗」觸發，橫向滑動時畫面外的卡片會一直透明，
     手機版直接顯示卡片（蓋過 v-reveal 的 inline 樣式） */
  .card {
    opacity: 1 !important;
    transform: none !important;
    flex: 0 0 90%;
    scroll-snap-align: center;
    padding: 24px 20px;
  }
  .card:hover {
    transform: none;
    box-shadow: none;
  }
  .line {
    font-size: 16px;
  }

  .pager {
    display: flex;
    justify-content: center;
    gap: 4px;
    margin-top: -16px;
  }
  /* 按鈕本身 24px 方便點，視覺上的點點畫在 ::before */
  .pager-dot {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    -webkit-tap-highlight-color: transparent;
  }
  .pager-dot::before {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: 4px;
    background: var(--c-border);
    transition:
      width 0.3s ease,
      background-color 0.3s ease;
  }
  .pager-dot.current {
    width: 36px;
  }
  .pager-dot.current::before {
    width: 24px;
    background: var(--c-primary-soft);
  }
}
</style>
