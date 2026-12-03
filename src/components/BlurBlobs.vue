<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

// Drifting blurred colour blobs (ref: madori452.github.io/2022_web home-bg).
// Each span is an invisible circle; only its offset, blurred box-shadow shows.
// The span orbits its own transform-origin, so the glow drifts in a slow loop.
// [colour (a/b/c), top %, left %, duration s, delay s, origin x vw, origin y vh, shadow direction]
const BLOBS = [
  ['a', 94, 54, 12, -7.5, 20, 25, 1],
  ['b', 64, 50, 11, -3, -18, -15, -1],
  ['a', 20, 97, 11.3, -0.6, -20, 15, -1],
  ['c', 36, 7, 10.8, -3.4, 16, 16, -1],
  ['c', 98, 22, 11.1, -9.7, 4, -12, 1],
  ['a', 91, 92, 11.5, -5.8, 24, -5, -1],
  ['c', 67, 70, 10.2, -10, -12, 2, 1],
  ['a', 31, 51, 11.2, -5.1, -10, -17, 1],
  ['b', 84, 100, 10.3, -6.3, 8, -22, -1],
]

// fewer, larger and softer than the reference (17 × 300px, 60px blur)
const SIZE = 420
const BLUR = 140

const blobs = BLOBS.map(([c, top, left, dur, delay, ox, oy, dir]) => ({
  top: `${top}%`,
  left: `${left}%`,
  color: `var(--blob-${c})`,
  animationDuration: `${dur}s`,
  animationDelay: `${delay}s`,
  width: `${SIZE}px`,
  height: `${SIZE}px`,
  transformOrigin: `${ox}vw ${oy}vh`,
  boxShadow: `${dir * 600}px 0 ${BLUR}px currentColor`,
}))

// 光暈位置是容器高度的百分比。若容器跟著區塊內容伸縮（例如手機版 Skills 展開/收起），
// 動畫期間每一格光暈都會移動並重新繪製大範圍模糊，手機上看起來像整個畫面重新 render。
// 因此把容器高度固定為量到的區塊高度，只在視窗寬度改變或頁面載入完成時重新量。
const el = ref(null)
let lastWidth = 0
function measure() {
  const box = el.value
  if (!box?.parentElement) return
  box.style.height = ''
  box.style.height = `${box.parentElement.offsetHeight}px`
  lastWidth = window.innerWidth
}
// 手機捲動時網址列伸縮也會觸發 resize，只有寬度改變才重新量
const onResize = () => window.innerWidth !== lastWidth && measure()

onMounted(() => {
  measure()
  window.addEventListener('resize', onResize, { passive: true })
  window.addEventListener('load', measure, { once: true })
  document.fonts?.ready.then(measure)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
  window.removeEventListener('load', measure)
})
</script>

<template>
  <div ref="el" class="blobs" aria-hidden="true">
    <span v-for="(style, i) in blobs" :key="i" :style="style" />
  </div>
</template>

<style scoped>
.blobs {
  /* light: pink / sky / periwinkle, as in the reference */
  --blob-a: rgba(239, 146, 172, 0.37);
  --blob-b: rgba(126, 215, 255, 0.36);
  --blob-c: rgba(151, 179, 252, 0.48);
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100%; /* 掛載後由 measure() 改成固定 px */
  overflow: hidden;
  pointer-events: none;
}

/* dark: purple / violet-blue / soft sky, kept dimmer so text stays readable */
:root[data-theme='dark'] .blobs {
  --blob-a: rgba(192, 132, 252, 0.28);
  --blob-b: rgba(103, 73, 255, 0.32);
  --blob-c: rgba(142, 194, 255, 0.2);
}

.blobs span {
  position: absolute;
  border-radius: 50%;
  backface-visibility: hidden;
  animation: blob-orbit linear infinite;
  will-change: transform;
  transition: color 0.25s ease;
}

@keyframes blob-orbit {
  to {
    transform: translateZ(1px) rotate(1turn);
  }
}

@media (prefers-reduced-motion: reduce) {
  .blobs span {
    animation: none;
  }
}

/* 手機版：每顆光暈若是獨立 GPU 圖層（will-change + 600px 偏移、140px 模糊陰影），
   以 3 倍像素密度計算單顆就要數十 MB，兩個區塊共 18 顆會讓 iOS Safari 記憶體不足而關閉分頁
   （「無法開啟這個網頁」）。手機版停止漂浮並取消獨立圖層，讓光暈只畫一次在區塊背景上。 */
@media (max-width: 768px) {
  .blobs span {
    animation: none;
    will-change: auto;
    backface-visibility: visible;
  }
}
</style>
