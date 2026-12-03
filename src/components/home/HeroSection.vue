<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LayeredArt from "../LayeredArt.vue";
import { hero } from "../../data/illustrations";
import { useTheme } from "../../composables/useTheme";
import { useLocale } from "../../composables/useLocale";
import { appReady } from "../../composables/useAppReady";
import resumeZh from "../../resume/rsume_zh.pdf?url";
import resumeEn from "../../resume/rsume_en.pdf?url";

const { theme } = useTheme();
const { t, isEn } = useLocale();
const base = computed(() => `assets/hero-${theme.value}`);
// CTA 連到目前語言的履歷表 PDF（與導覽列「履歷表」相同）
const resumeHref = computed(() => (isEn.value ? resumeEn : resumeZh));

// Typewriter title. Untyped characters stay in the layout (hidden) so nothing shifts.
const titleLines = ["Hi, I am Tracy,", "FrontEnd Engineer"];
const total = titleLines.join("").length;
const typed = ref(0);
const typingDone = computed(() => typed.value >= total);
let timer = null;

// characters of line i that are already typed
const shown = (i) => {
  const before = titleLines.slice(0, i).join("").length;
  return Math.max(0, Math.min(titleLines[i].length, typed.value - before));
};
// the cursor sits on the line currently being typed (last line once finished)
const cursorLine = computed(() => {
  let n = typed.value;
  for (let i = 0; i < titleLines.length; i++) {
    if (n < titleLines[i].length || i === titleLines.length - 1) return i;
    n -= titleLines[i].length;
  }
  return 0;
});

// 最新打出的字所在的行（用來讓該字「彈」進來）
const newCharLine = computed(() => {
  if (!typed.value || typingDone.value) return -1;
  let n = typed.value;
  for (let i = 0; i < titleLines.length; i++) {
    if (n <= titleLines[i].length) return i;
    n -= titleLines[i].length;
  }
  return -1;
});

// 每打一個字，插圖鍵盤隨機按下一顆鍵
function pressKey() {
  const keys = heroEl.value?.querySelectorAll(".anim-type-key");
  if (!keys?.length) return;
  const key = keys[Math.floor(Math.random() * keys.length)];
  key.classList.add("key-down");
  setTimeout(() => key.classList.remove("key-down"), 110);
}

function startTyping() {
  // 減少動態效果或手機版（≤ 768px）：標題直接完整顯示，不跑打字動畫
  if (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    matchMedia("(max-width: 768px)").matches
  ) {
    typed.value = total;
    return;
  }
  const tick = () => {
    typed.value++;
    pressKey();
    if (typed.value >= total) return;
    // brief pause at the end of each line
    const atLineEnd = titleLines.some(
      (_, i) => typed.value === titleLines.slice(0, i + 1).join("").length,
    );
    timer = setTimeout(tick, atLineEnd ? 420 : 70 + Math.random() * 50);
  };
  timer = setTimeout(tick, 400);
}

// 螢幕上的程式編輯器：程式碼行數隨打字進度長出來（寬度單位：螢幕座標 px）
const CODE = [
  { indent: 0, w: 70 },
  { indent: 10, w: 96 },
  { indent: 20, w: 60 },
  { indent: 20, w: 84 },
  { indent: 10, w: 42 },
  { indent: 10, w: 110 },
  { indent: 20, w: 72 },
  { indent: 0, w: 30 },
];
// 螢幕狀態：code = 打程式中、ok = Build OK、off = 淡出露出設計畫面
// 標題打字時進度跟著標題走；打完後由 runScreenLoop() 輪迴播放
const screenP = ref(0);
const screenState = ref("code");
let screenTimer = null;
watch(typed, (n) => {
  if (n < total) screenP.value = n / total;
  else {
    screenP.value = 1;
    screenState.value = "ok";
    // 減少動態效果時不輪迴（螢幕編輯器也不顯示）
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      screenTimer = setTimeout(runScreenLoop, 1800);
  }
});

const wait = (ms) => new Promise((r) => (screenTimer = setTimeout(r, ms)));
let looping = true;
async function runScreenLoop() {
  while (looping) {
    screenState.value = "off"; // 淡出，露出設計畫面
    await wait(3000);
    if (!looping) return;
    screenP.value = 0; // 在隱藏狀態下先清空，淡入時不會看到程式碼縮回去
    await wait(200);
    screenState.value = "code";
    await wait(500);
    // 程式碼一跳一跳地打出來（約 2.6 秒）
    while (looping && screenP.value < 1) {
      screenP.value = Math.min(1, screenP.value + 0.02 + Math.random() * 0.035);
      await wait(60 + Math.random() * 40);
    }
    if (!looping) return;
    screenState.value = "ok";
    await wait(1800);
  }
}
onBeforeUnmount(() => {
  looping = false;
  clearTimeout(screenTimer);
});

const codeLines = computed(() => {
  const r = screenP.value;
  return CODE.map((l, i) => {
    const f = Math.min(1, Math.max(0, r * CODE.length - i));
    return {
      style: { marginLeft: `${l.indent}px`, width: `${l.w * f}px` },
      on: f > 0 && f < 1,
    };
  });
});

// Wait for the loading screen to clear (immediate when coming back from another page)
onMounted(() => {
  if (appReady.value) startTyping();
  else watch(appReady, (ready) => ready && startTyping(), { once: true });
});
onBeforeUnmount(() => clearTimeout(timer));

// 插圖路面上的流線（參考 Vercel Frontend Cloud）：光束沿底圖 union.svg 的白色路面中心線流動，
// 在路口以圓角轉彎。座標直接用 union.svg 的座標系（union 在插圖內位於 -639, -354），
// 插圖可見範圍為 x 639–1426、y 354–987。
// 路面中心線（由 union.svg 兩側邊線取中點算出）：
//  主幹道  y = 12 + 0.5345x（左上 → 右下）
//  右斜道  y = 1285.5 − 0.507x（螢幕後方，右上 → 左下）
//  左斜道  y = 1079 − 0.507x（Figma 下方）
//  下方道  (667, 741) → (1518, 1150)（斜率 0.487）
const FLOW_VIEWBOX = `639 354 ${hero.width} ${hero.height}`;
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
};
// 底線：路網每段只畫一次
const flowBase = [
  [J.mainL, J.mainR],
  [J.s2R, J.s2C],
  [J.mainS3, J.s3L],
  [J.s3C, J.cR],
];
// 光束路徑：沿路網串接，經過路口時轉彎
const flowRoutes = [
  [J.mainL, J.mainR],
  [J.s2R, J.s2C, J.cR],
  [J.mainL, J.mainS3, J.s3C, J.s2C, J.cR],
  [J.s3L, J.mainS3, J.mainS2, J.s2R],
  [J.s2R, J.mainS2, J.mainL],
  [J.cR, J.s3C, J.mainS3, J.mainS2, J.mainR],
];

// 折線 → 圓角 path
function roundPath(pts, r = 14) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [p0, p1, p2] = [pts[i - 1], pts[i], pts[i + 1]];
    const cut = (from, to) => {
      const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
      return [
        from[0] + ((to[0] - from[0]) * r) / len,
        from[1] + ((to[1] - from[1]) * r) / len,
      ];
    };
    const [ax, ay] = cut(p1, p0);
    const [bx, by] = cut(p1, p2);
    d += ` L${ax} ${ay} Q${p1[0]} ${p1[1]} ${bx} ${by}`;
  }
  const last = pts[pts.length - 1];
  return `${d} L${last[0]} ${last[1]}`;
}

const flowLines = flowBase.map((pts) => roundPath(pts));
// 打字完成後才「通電」：底線先畫出，光束再依序出發（正延遲，從起點開始流）
const flows = flowRoutes.map((pts, i) => {
  const dur = 4 + Math.random() * 3;
  return {
    d: roundPath(pts),
    style: {
      animationDuration: `${dur}s`,
      animationDelay: `${1.6 + i * 0.45}s`,
    },
    alt: i % 2, // 交錯兩種光束長度
  };
});
// 主電流：從左下沿左斜道流進螢幕後方（主幹道 × 左斜道路口），
// 抵達時螢幕亮起、鍵盤按一下 —— 三者共用 --power-dur / --power-delay 保持同步
const powerPath = roundPath([J.s3L, J.mainS3]);

// 滑出畫面時暫停背景動畫，省 CPU / 電量
const heroEl = ref(null);
const offscreen = ref(false);
let heroObserver;
onMounted(() => {
  heroObserver = new IntersectionObserver(
    ([e]) => (offscreen.value = !e.isIntersecting),
  );
  heroObserver.observe(heroEl.value);
});
onBeforeUnmount(() => heroObserver?.disconnect());
</script>

<template>
  <section
    ref="heroEl"
    class="hero"
    :class="{ in: appReady, typed: typingDone, paused: offscreen }"
    id="top"
  >
    <!-- 1440-wide decorative stage, centred -->
    <div class="stage" aria-hidden="true">
      <div class="glow">
        <div class="ellipse e5">
          <div class="rot">
            <div class="bleed">
              <img :src="`${base}/ellipse5.svg`" alt="" />
            </div>
          </div>
        </div>
        <div class="ellipse e4">
          <div class="rot">
            <div class="bleed">
              <img :src="`${base}/ellipse4.svg`" alt="" />
            </div>
          </div>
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
            <linearGradient
              id="hero-flow-grad"
              gradientUnits="userSpaceOnUse"
              x1="639"
              y1="354"
              x2="1426"
              y2="987"
            >
              <stop offset="0" stop-color="var(--hero-flow-a)" />
              <stop offset="1" stop-color="var(--hero-flow-b)" />
            </linearGradient>
          </defs>
          <path
            v-for="(d, i) in flowLines"
            :key="`l${i}`"
            class="flow-line"
            :d="d"
            pathLength="1"
          />
          <g class="flow-beams">
            <!-- 每條光束 = 半透明粗線（光暈）+ 細線（核心），取代成本高的 drop-shadow -->
            <template v-for="(f, i) in flows" :key="`b${i}`">
              <path
                class="flow-beam halo"
                :class="{ alt: f.alt }"
                :d="f.d"
                pathLength="1"
                :style="f.style"
              />
              <path
                class="flow-beam"
                :class="{ alt: f.alt }"
                :d="f.d"
                pathLength="1"
                :style="f.style"
              />
            </template>
            <path class="flow-power halo" :d="powerPath" pathLength="1" />
            <path class="flow-power" :d="powerPath" pathLength="1" />
          </g>
        </svg>
        <template #top>
          <!-- 程式編輯器（貼合螢幕斜面）：打程式 → Build OK → 淡出露出設計畫面，輪迴播放 -->
          <div class="screen-ui" :class="screenState">
            <div class="sui-bar"><i /><i /><i /></div>
            <div class="sui-code">
              <span
                v-for="(l, i) in codeLines"
                :key="i"
                class="sui-line"
                :class="[`c${i % 4}`, { on: l.on }]"
                :style="l.style"
              />
            </div>
            <span class="sui-ok">✓ Build OK</span>
          </div>
          <!-- 主電流抵達時螢幕亮起，游標處出現點擊波紋 -->
          <span class="screen-glow" />
          <span class="screen-click" />
        </template>
      </LayeredArt>
    </div>

    <div class="content">
      <h1 class="title" :aria-label="titleLines.join(' ')">
        <span
          v-for="(line, i) in titleLines"
          :key="i"
          class="type-line"
          aria-hidden="true"
        >
          <template v-if="newCharLine === i"
            >{{ line.slice(0, shown(i) - 1)
            }}<span :key="typed" class="new-char">{{
              line[shown(i) - 1]
            }}</span></template
          ><template v-else>{{ line.slice(0, shown(i)) }}</template
          ><span
            v-if="cursorLine === i"
            class="cursor"
            :class="{ done: typingDone }"
          /><span class="untyped">{{ line.slice(shown(i)) }}</span>
        </span>
      </h1>
      <!-- English is much longer: .lead-en narrows it and breaks after “&” (each item stays whole) -->
      <p class="lead" :class="{ 'lead-en': isEn }">
        <template v-for="(item, i) in t('hero.lead')" :key="i">
          <!-- EN: a plain space after “&” is the line-break point and collapses, so line 2 isn't indented -->
          <template v-if="i && isEn"
            >&nbsp;&nbsp;{{ `${t("hero.and")} ` }}</template
          >
          <template v-else-if="i"
            >&nbsp;&nbsp;{{ t("hero.and") }}&nbsp;&nbsp;</template
          >
          <span class="lead-item"
            ><span class="num">{{ item.num }}</span
            >{{ item.text }}</span
          >
        </template>
      </p>
      <a :href="resumeHref" class="cta" target="_blank" rel="noopener">{{
        t("hero.cta")
      }}</a>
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

/* 打字中：游標帶光暈 */
.cursor:not(.done) {
  box-shadow: 0 0 10px var(--hero-number);
}

/* 新打出的字從上方帶模糊、用主色彈進來 */
.new-char {
  display: inline-block;
  white-space: pre;
  animation: char-pop 0.32s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes char-pop {
  from {
    opacity: 0;
    transform: translateY(-0.35em) scale(1.4);
    color: var(--hero-number);
    filter: blur(3px);
  }
  60% {
    color: var(--hero-number);
  }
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
  background-position: calc(131.76px + var(--cell-x))
    calc(68.86px + var(--cell-y));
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
  /* 通電前隱藏，打字完成後由起點畫到終點 */
  stroke-dasharray: 1 1;
  stroke-dashoffset: 1;
}

.hero.typed .flow-line {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 1.4s cubic-bezier(0.65, 0, 0.35, 1) 0.2s;
}

/* pathLength=1：dasharray 0.14 = 光束長度，dashoffset 從 1.14 → 0 沿走線方向流動 */
.flow-beam,
.flow-power {
  stroke: url(#hero-flow-grad);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-dasharray: 0.14 1;
  stroke-dashoffset: 1.14;
  opacity: 0;
}

.flow-beam.alt {
  stroke-dasharray: 0.08 1;
  stroke-width: 1.2;
}

/* 光暈：同一條光束的粗、半透明版本 */
.halo {
  stroke-width: 7;
  stroke-opacity: 0.2;
}

.flow-beam.alt.halo {
  stroke-width: 5;
}

.hero.typed .flow-beam {
  animation: flow-beam 5s cubic-bezier(0.45, 0, 0.55, 1) backwards infinite;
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

/* ── 主電流 → 螢幕亮起 → 鍵盤按下（共用時間軸） ── */
.hero {
  --power-dur: 4.5s;
  --power-delay: 1.4s;
}

.flow-power {
  stroke-width: 2.2;
  stroke-dasharray: 0.18 1.2;
  stroke-dashoffset: 1.38;
}

.flow-power.halo {
  stroke-width: 9;
  stroke-opacity: 0.28;
}

/* 0 → 62%：光束由左下流進螢幕後方（約 32% 開始、41% 完全被螢幕遮住），之後休息到下一輪 */
.hero.typed .flow-power {
  animation: flow-power var(--power-dur) linear var(--power-delay) infinite;
}

@keyframes flow-power {
  0% {
    stroke-dashoffset: 1.38;
    opacity: 0;
  }
  6% {
    opacity: 1;
  }
  62% {
    stroke-dashoffset: 0.2;
    opacity: 1;
  }
  63%,
  100% {
    stroke-dashoffset: 0.2;
    opacity: 0;
  }
}

/* 螢幕位置（插圖座標）：螢幕面約 x 338–514、y 144–348 */
.screen-glow {
  position: absolute;
  left: 340px;
  top: 150px;
  width: 172px;
  height: 196px;
  border-radius: 50%;
  /* 螢幕底色接近白色，用半透明色光直接疊上（screen 混合在淺色模式看不出來） */
  background: radial-gradient(
    closest-side,
    var(--hero-flow-b) 0%,
    rgba(168, 140, 255, 0.6) 55%,
    transparent 100%
  );
  filter: blur(6px);
  opacity: 0;
  pointer-events: none;
}

.hero.typed .screen-glow {
  animation: screen-glow var(--power-dur) ease-out var(--power-delay) infinite;
}

@keyframes screen-glow {
  0%,
  36% {
    opacity: 0;
  }
  44% {
    opacity: 0.5;
  }
  72%,
  100% {
    opacity: 0;
  }
}

.hero.typed :deep(.anim-key) {
  animation: key-press var(--power-dur) ease-out var(--power-delay) infinite;
}

@keyframes key-press {
  0%,
  40%,
  52%,
  100% {
    transform: none;
  }
  44% {
    transform: translateY(2.5px);
  }
}

/* ── 螢幕上的程式編輯器 ──
   螢幕面（插圖座標）：左上 (338.9, 228.2)、右上 (513.9, 146.4)、左下 (338.9, 348.4)
   = 175×120 的矩形以左上為原點 skewY(-25.04°) */
.screen-ui {
  position: absolute;
  left: 338.9px;
  top: 228.2px;
  width: 175px;
  height: 120px;
  padding: 8px 12px;
  background: #e0e1ef;
  transform-origin: 0 0;
  transform: skewY(-25.04deg);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.hero.in .screen-ui {
  opacity: 1;
}

/* 輪迴中的淡出段：露出原本的設計畫面 */
.hero.in .screen-ui.off {
  opacity: 0;
  transition: opacity 0.7s ease;
}

.sui-bar {
  display: flex;
  gap: 3px;
  margin-bottom: 9px;
}

.sui-bar i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #f2a0a0;
}

.sui-bar i:nth-child(2) {
  background: #f3d27a;
}

.sui-bar i:nth-child(3) {
  background: #9fd5a0;
}

.sui-code {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.sui-line {
  display: block;
  height: 5px;
  border-radius: 3px;
  transition: width 0.12s linear;
}

.sui-line.c0 {
  background: #8a6cff;
}
.sui-line.c1 {
  background: #6ab8f0;
}
.sui-line.c2 {
  background: #c98ad8;
}
.sui-line.c3 {
  background: #9aa3c4;
}

/* 正在輸入的那一行，尾端有閃爍游標 */
.sui-line.on {
  box-shadow: 3px 0 0 -1px #3e3a5c;
}

.sui-ok {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 2px 7px;
  border-radius: 8px;
  background: #3fae6a;
  color: #fff;
  font: 700 9px/1.4 var(--font-en);
  opacity: 0;
  transform: scale(0.6);
  transition:
    opacity 0.25s ease,
    transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.screen-ui.ok .sui-ok {
  opacity: 1;
  transform: none;
}

/* 打字時鍵盤按鍵被按下 */
.art :deep(.anim-type-key) {
  transition: transform 0.08s ease-out;
}

.art :deep(.anim-type-key.key-down) {
  transform: translateY(2.5px);
}

/* 主電流抵達：螢幕游標處的點擊波紋（貼合螢幕斜面） */
.screen-click {
  position: absolute;
  left: 444.5px; /* 螢幕上游標箭頭尖端（g2898 內 144, 143） */
  top: 255.6px;
  width: 22px;
  height: 22px;
  margin: -11px 0 0 -11px;
  border: 2px solid var(--hero-flow-a);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  transform: skewY(-25.04deg) scale(0.2);
}

.hero.typed .screen-click {
  animation: screen-click var(--power-dur) ease-out var(--power-delay) infinite;
}

@keyframes screen-click {
  0%,
  42% {
    opacity: 0;
    transform: skewY(-25.04deg) scale(0.2);
  }
  45% {
    opacity: 1;
  }
  62%,
  100% {
    opacity: 0;
    transform: skewY(-25.04deg) scale(1.8);
  }
}

/* ── 物件漂浮 ── */
.art :deep(.anim-float-a) {
  animation: float 3.4s ease-in-out infinite;
}

.art :deep(.anim-float-b) {
  --float-x: -4px;
  animation: float 4.2s ease-in-out -1.5s infinite;
}

.art :deep(.anim-float-figma) {
  --float-y: -9px;
  --float-x: 0px;
  --float-r: 0deg;
  animation: float 4.8s ease-in-out -0.8s infinite;
}

/* 上浮時帶一點橫移與傾斜，比單純上下更有漂浮感 */
@keyframes float {
  50% {
    transform: translate(var(--float-x, 3px), var(--float-y, -16px))
      rotate(var(--float-r, 6deg));
  }
}

/* 滑出畫面時暫停所有背景動畫 */
.hero.paused .stage,
.hero.paused .stage * {
  animation-play-state: paused !important;
}

/* 手機版不做進場淡入：插圖、說明、按鈕、scroll down 直接顯示 */
@media (max-width: 768px) {
  .hero :is(.art, .lead, .cta, .scroll-down) {
    opacity: 1 !important;
    animation: none !important;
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
  .flow-line {
    stroke-dashoffset: 0;
  }
  .screen-ui {
    display: none;
  }
  .hero .flow-line,
  .hero .flow-beam,
  .hero .flow-power,
  .hero .screen-glow,
  .hero .screen-click,
  .new-char,
  .art :deep(.layer) {
    transition: none;
    animation: none !important;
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
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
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

:root[data-theme="dark"] .scroll-down span {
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
    font-size: 32px;
  }
  .lead {
    font-size: 14px;
  }
  .num {
    font-size: 28px;
  }
  .content {
    gap: 24px;
  }
}
</style>
