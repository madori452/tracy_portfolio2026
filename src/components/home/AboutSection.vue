<script setup>
import BlurBlobs from "../BlurBlobs.vue";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import LayeredArt from "../LayeredArt.vue";
import { useLocale } from "../../composables/useLocale";
import { emphasisParts as parts } from "../../utils/emphasis";
import {
  skillFrontEnd,
  skillGis,
  skillKeyboard,
  skillAi,
} from "../../data/illustrations";

const { t } = useLocale();

// Card titles and art are shared; subtitle / items come from the locale messages
// icon：手機版收合選單標題用的線條圖示（24×24，stroke 跟著文字顏色）
const cards = [
  {
    title: "FrontEnd",
    art: skillFrontEnd,
    icon: ["M8 7l-5 5 5 5", "M16 7l5 5-5 5", "M14 4l-4 16"],
  },
  {
    title: "Web UI & GIS",
    art: skillGis,
    icon: [
      "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z",
      "M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    ],
  },
  {
    title: "Engineering & Tools",
    art: skillKeyboard,
    icon: [
      "M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",
      "M6 10h.01M10 10h.01M14 10h.01M18 10h.01",
      "M7 14h10",
    ],
  },
  {
    title: "AI & Design Workflow",
    art: skillAi,
    tight: true,
    icon: [
      "M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z",
      "M19 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z",
    ],
  },
];
const skills = computed(() =>
  cards.map((c, i) => ({ ...c, ...t("about.skills")[i] })),
);

// Certifications：badge 圖片中英文共用，依順序對應 messages 的 about.certifications
const certBadges = [
  "assets/badge/badge_icon_101.png",
  "assets/badge/badge_icon_inaction.png",
];
const certs = computed(() =>
  t("about.certifications").map((c, i) => ({ ...c, badge: certBadges[i] })),
);

// 手機版（≤ 768px）Skills 變成收合選單，預設全部收起；桌機版全部展開。
// 標題列永遠是同一顆 <button>，不依裝置切換元素（避免整列被拆掉重建）；
// 收合樣式只寫在手機版 media query 裡，桌機版的 .open 不會有任何效果。
// isMobile 只用來切換無障礙屬性（aria-expanded、tabindex），不影響 DOM 結構。
const mq =
  typeof window !== "undefined" ? window.matchMedia("(max-width: 768px)") : null;
const isMobile = ref(mq?.matches ?? false);
const onMq = (e) => (isMobile.value = e.matches);
onMounted(() => mq?.addEventListener("change", onMq));
onBeforeUnmount(() => mq?.removeEventListener("change", onMq));

const openSet = ref(new Set());
const isOpen = (i) => openSet.value.has(i);
function toggle(i) {
  if (!isMobile.value) return;
  const next = new Set(openSet.value);
  next.has(i) ? next.delete(i) : next.add(i);
  openSet.value = next;
}
</script>

<template>
  <section class="about" id="about">
    <BlurBlobs />
    <div class="glow" aria-hidden="true">
      <div class="glow-rot"><img :src="'assets/about/glow.png'" alt="" /></div>
    </div>

    <div class="container inner">
      <h2 v-reveal="'down'" class="section-title">{{ t("about.title") }}</h2>

      <div class="intro">
        <div v-reveal class="bio">
          <p v-for="(para, i) in t('about.bio')" :key="i">
            <template v-for="(line, j) in para" :key="j"
              ><br v-if="j" /><template v-for="(p, k) in parts(line)" :key="k"
                ><strong v-if="p.em" class="em">{{ p.text }}</strong
                ><template v-else>{{ p.text }}</template></template
              ></template
            >
          </p>
        </div>
        <div v-reveal="{ from: 'scale', delay: 0.15 }" class="pic">
          <div class="photo">
            <img :src="'assets/about/photo.png'" :alt="t('about.photoAlt')" />
            <span class="photo-tint" />
          </div>
        </div>
      </div>

      <h2 v-reveal="'down'" class="section-title" id="skills">Skills</h2>

      <div class="skills">
        <article
          v-for="(s, i) in skills"
          :key="s.title"
          v-reveal="{ delay: i * 0.1 }"
          class="card"
          :class="{ open: isOpen(i) }"
        >
          <!-- 標題列固定是 button；桌機版用 CSS 關掉點擊、tabindex -1 不讓鍵盤停留 -->
          <h3 class="card-head">
            <button
              type="button"
              class="card-toggle"
              :tabindex="isMobile ? undefined : -1"
              :aria-expanded="isMobile ? isOpen(i) : undefined"
              :aria-controls="isMobile ? `skill-body-${i}` : undefined"
              @click="toggle(i)"
            >
              <span class="card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path v-for="d in s.icon" :key="d" :d="d" />
                </svg>
              </span>
              <span class="card-heading">
                <span class="card-title">{{ s.title }}</span>
                <span class="card-sub">{{ s.subtitle }}</span>
              </span>
              <svg class="chevron" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
          </h3>
          <div :id="`skill-body-${i}`" class="card-collapse">
            <div class="card-body">
              <ul class="list" :class="{ tight: s.tight }">
                <li v-for="item in s.items" :key="item">{{ item }}</li>
              </ul>
              <LayeredArt
                class="card-art"
                base="assets/about"
                :width="s.art.width"
                :height="s.art.height"
                :layers="s.art.layers"
                :mask="s.art.mask"
              />
            </div>
          </div>
        </article>
      </div>

      <h2 v-reveal="'down'" class="section-title" id="certifications">
        Certifications
      </h2>

      <div class="certs">
        <article
          v-for="(c, i) in certs"
          :key="c.title"
          v-reveal="{ delay: i * 0.1 }"
          class="cert"
        >
          <div class="cert-head">
            <!-- 標題已說明證照名稱，badge 視為裝飾圖 -->
            <img
              class="cert-icon"
              :src="c.badge"
              alt=""
              width="56"
              height="56"
              loading="lazy"
            />
            <div class="cert-heading">
              <h3 class="cert-title">{{ c.title }}</h3>
              <p class="cert-issuer">{{ c.issuer }}</p>
            </div>
          </div>
          <hr class="cert-divider" />
          <p class="cert-desc">{{ c.desc }}</p>
          <ul class="cert-tags">
            <li v-for="tag in c.tags" :key="tag" class="tag">{{ tag }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  position: relative;
  overflow: hidden;
  padding: 120px 0;
  background: var(--c-bg);
}

.glow {
  position: absolute;
  left: calc(50% - 720px + 151px);
  top: 105px;
  width: 1232.596px;
  height: 1478.295px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.glow-rot {
  position: relative;
  flex: none;
  width: 656.623px;
  height: 1327.887px;
  transform: rotate(30deg);
  filter: blur(100.432px);
  opacity: 0.45;
}

.glow-rot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.8;
}

.inner {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 64px;
}

.intro {
  display: flex;
  gap: 60px;
  align-items: flex-start;
  justify-content: center;
}

.bio {
  width: 676px;
  padding-bottom: 64px;
  font-size: 20px;
  line-height: 1.75;
  letter-spacing: 0.4px;
}

.pic {
  position: relative;
  width: 367px;
  height: 330px;
  flex-shrink: 0;
}

/* circular crop = Figma mask (287px circle) */
.photo {
  position: absolute;
  left: 40px;
  top: 21px;
  width: 287px;
  height: 287px;
  border-radius: 50%;
  overflow: hidden;
}

.photo img {
  position: absolute;
  left: -0.02%;
  top: -12.92px;
  width: 100.04%;
  height: 312.83px;
}

.photo-tint {
  position: absolute;
  inset: 0;
  background: rgba(248, 248, 248, 0.07);
}

.skills {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 536px));
  justify-content: start;
  gap: 64px 63px;
}

.card {
  min-height: 428px;
  padding: 40px 32px;
  border: 1px solid var(--c-border);
  border-radius: 12px;
  background: var(--c-surface);
  display: flex;
  flex-direction: column;
  gap: 20px;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(131, 30, 210, 0.1);
}

.card-head {
  margin: 0;
  font-size: inherit;
  font-weight: inherit;
}

/* 桌機：標題與副標題上下排列，icon 與箭頭只在手機版出現 */
/* 桌機：標題列只是一般標題，不可點 */
.card-toggle {
  display: block;
  width: 100%;
  text-align: left;
  cursor: default;
  pointer-events: none;
}

.card-heading {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.card-icon,
.chevron {
  display: none;
}

.card-title {
  font-family: var(--font-en);
  font-weight: 700;
  font-size: 22px;
  line-height: 1.25;
}

.card-sub {
  font-weight: 700;
  font-size: 18px;
  line-height: 1.5;
}

.card-body {
  display: flex;
  align-items: center;
  gap: 10px;
}

.list {
  flex: 1;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 18px;
  line-height: 1.75;
  letter-spacing: 0.36px;
}

.list.tight {
  line-height: 1.5;
}

/* Certifications：與 Skills 卡片同欄寬（2 × 536px，間距 63px） */
.certs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 536px));
  justify-content: start;
  gap: 64px 63px;
}

.cert {
  padding: 40px 32px;
  border: 1px solid var(--c-border);
  border-radius: 12px;
  background: var(--c-surface);
  display: flex;
  flex-direction: column;
  gap: 20px;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.cert:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(131, 30, 210, 0.1);
}

.cert-head {
  display: flex;
  align-items: center;
  gap: 16px;
}

.cert-icon {
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  object-fit: cover;
}

.cert-heading {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.cert-title {
  font-family: var(--font-en);
  font-size: 22px;
  line-height: 1.25;
}

.cert-issuer {
  font-size: 16px;
  line-height: 1.5;
  color: color-mix(in srgb, var(--c-text) 70%, transparent);
}

.cert-divider {
  width: 100%;
  height: 1px;
  margin: 0;
  border: 0;
  background: var(--c-border);
}

.cert-desc {
  font-size: 18px;
  line-height: 1.75;
  letter-spacing: 0.36px;
}

.cert-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

@media (max-width: 1200px) {
  .intro {
    justify-content: flex-start;
  }
  .certs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px;
  }
  .skills {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px;
  }
}

@media (max-width: 900px) {
  .about {
    padding: 80px 0;
  }
  .intro {
    flex-direction: column-reverse;
    gap: 16px;
  }
  .bio {
    width: auto;
    padding-bottom: 0;
    font-size: 17px;
  }
  .bio br {
    display: none;
  }
  .skills,
  .certs {
    grid-template-columns: 1fr;
  }
  .card {
    min-height: 0;
  }
}

/* 手機：Certifications 卡片縮小內距與字級 */
@media (max-width: 768px) {
  .certs {
    gap: 12px;
  }
  .cert {
    padding: 24px 20px;
    gap: 16px;
  }
  .cert:hover {
    transform: none;
    box-shadow: none;
  }
  .cert-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
  }
  .cert-title {
    font-size: 18px;
  }
  .cert-issuer {
    font-size: 14px;
  }
  .cert-desc {
    font-size: 16px;
  }
}

/* 手機：照片等比縮小為 60%（287px → 172px） */
@media (max-width: 768px) {
  .pic {
    width: 220px;
    height: 198px;
  }
  .photo {
    left: 24px;
    top: 13px;
    width: 172px;
    height: 172px;
  }
  .photo img {
    top: -7.75px;
    height: 187.7px;
  }
  .inner {
    gap: 36px;
  }
}

/* 手機：Skills 變成收合選單（icon＋標題＋箭頭），隱藏插圖只留文字清單 */
@media (max-width: 768px) {
  .skills {
    gap: 12px;
  }
  .card {
    padding: 0;
    gap: 0;
  }
  .card:hover {
    transform: none;
    box-shadow: none;
  }
  .card-art {
    display: none;
  }

  .card-toggle {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    padding: 16px 20px;
    text-align: left;
    cursor: pointer;
    pointer-events: auto;
    color: inherit;
    touch-action: manipulation; /* 取消雙擊縮放的判斷延遲 */
    -webkit-tap-highlight-color: transparent;
  }

  .card-icon {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--c-primary-soft) 18%, transparent);
    color: var(--c-accent);
  }
  .card-icon svg,
  .chevron {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .card-icon svg {
    width: 22px;
    height: 22px;
  }

  .card-heading {
    flex: 1;
    min-width: 0;
    gap: 2px;
  }
  .card-title {
    font-size: 18px;
  }
  .card-sub {
    font-size: 14px;
    font-weight: 400;
    color: var(--c-nav-link);
  }

  .chevron {
    display: block;
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    color: var(--c-nav-link);
    transition: transform 0.3s ease;
  }
  .card.open .chevron {
    transform: rotate(180deg);
  }

  /* 直接開關、不做高度動畫：展開動畫期間每一格都會讓下方整頁重新排版與重繪，
     手機上會看起來像畫面重新 render */
  .card-collapse {
    display: none;
  }
  .card.open .card-collapse {
    display: block;
  }
  .list {
    padding: 0 20px 18px 74px; /* 對齊標題文字（20 + 40 icon + 14 間距） */
    font-size: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    .chevron {
      transition: none;
    }
  }
}

/* 手機版隱藏大面積 filter: blur(100px) 光暈（模糊範圍外擴後的圖層非常吃記憶體），
   背景色彩由 BlurBlobs 提供 */
@media (max-width: 768px) {
  .glow {
    display: none;
  }
}
</style>
