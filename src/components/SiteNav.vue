<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTheme } from "../composables/useTheme";
import { useLocale } from "../composables/useLocale";
import resumeZh from "../resume/rsume_zh.pdf?url";
import resumeEn from "../resume/rsume_en.pdf?url";

const { theme, toggleTheme } = useTheme();
const { locale, t } = useLocale();
const route = useRoute();
const router = useRouter();

const art = computed(() => `assets/hero-${theme.value}`);

// 履歷表依目前語言連到中文或英文版 PDF
const links = computed(() => [
  { label: t("nav.about"), to: { name: "home", hash: "#about" }, key: "about" },
  { label: t("nav.works"), to: { name: "home", hash: "#works" }, key: "works" },
  {
    label: t("nav.resume"),
    href: locale.value === "en" ? resumeEn : resumeZh,
    key: "resume",
  },
]);

const langs = [
  { key: "zh", label: "CH" },
  { key: "en", label: "EN" },
];

// 首頁依捲動位置標示目前所在區塊（scroll spy）；作品內頁固定標示「作品集」
// 區塊 id → 對應的選單項目；Hero 不對應任何項目
const SECTION_TO_LINK = {
  about: "about",
  experience: "about",
  works: "works",
  future: "about",
};
const navEl = ref(null);
const spyKey = ref(null);

let ticking = false;
function updateSpy() {
  ticking = false;
  if (route.name !== "home") return;
  // 判定線：導覽列下緣再往下 1/3 個可視高度，區塊頂端越過這條線就算進入
  const navH = navEl.value?.offsetHeight ?? 80;
  const line = navH + (window.innerHeight - navH) / 3;
  let current = null;
  for (const id of Object.keys(SECTION_TO_LINK)) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= line) {
      current = SECTION_TO_LINK[id];
    }
  }
  spyKey.value = current;
}
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(updateSpy);
}

onMounted(() => {
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();
});
// 換頁（例如從作品頁回首頁）後重新判斷一次
const removeAfterEach = router.afterEach(() => requestAnimationFrame(onScroll));
onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
  removeAfterEach();
});

const activeKey = computed(() =>
  route.name === "project" ? "works" : route.name === "home" ? spyKey.value : null,
);

// CH / EN switch to the same page in the other language (/#/… ↔ /#/en/…)
function switchLang(key) {
  if (key === locale.value) return;
  router.push({
    name: route.name ?? "home",
    params: { ...route.params, lang: key === "en" ? "en" : "" },
    query: route.query,
    hash: route.hash,
  });
}
</script>

<template>
  <header ref="navEl" class="nav">
    <div class="nav-inner">
      <RouterLink
        :to="{ name: 'home' }"
        class="logo"
        :aria-label="t('nav.home')"
      >
        <span class="logo-mark">
          <span class="logo-clip">
            <span class="logo-bleed"
              ><img :src="`${art}/logo.svg`" alt=""
            /></span>
          </span>
        </span>
        <span class="logo-text">Tracy</span>
      </RouterLink>

      <div class="right">
        <nav class="links">
          <template v-for="link in links" :key="link.key">
            <RouterLink
              v-if="link.to"
              :to="link.to"
              class="link"
              :class="{ active: activeKey === link.key }"
            >
              {{ link.label }}
            </RouterLink>
            <a
              v-else
              :href="link.href"
              class="link"
              target="_blank"
              rel="noopener"
            >
              {{ link.label }}
            </a>
          </template>
        </nav>

        <div class="controls">
          <span class="lang" role="group" :aria-label="t('nav.language')">
            <template v-for="(l, i) in langs" :key="l.key">
              <span v-if="i" aria-hidden="true"> / </span>
              <button
                class="lang-btn"
                :class="{ current: locale === l.key }"
                :aria-pressed="locale === l.key"
                :lang="l.key === 'en' ? 'en' : 'zh-Hant'"
                @click="switchLang(l.key)"
              >
                {{ l.label }}
              </button>
            </template>
          </span>

          <!-- 開關：圓鈕在 Light 時靠左、Dark 時滑到右側，文字與底色跟著切換 -->
          <button
            class="theme-toggle"
            :class="theme"
            role="switch"
            :aria-checked="theme === 'dark'"
            :aria-label="theme === 'dark' ? t('nav.toLight') : t('nav.toDark')"
            @click="toggleTheme"
          >
            <span class="toggle-label label-light" aria-hidden="true">Light</span>
            <span class="toggle-label label-dark" aria-hidden="true">Dark</span>
            <span class="toggle-knob">
              <img class="toggle-dot" :src="`${art}/toggle-dot.svg`" alt="" />
              <img class="toggle-icon" :src="`${art}/keyboard.png`" alt="" />
            </span>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: 50;
  height: 80px;
  background: var(--c-nav-bg);
  box-shadow: var(--nav-shadow);
  transition: background-color 0.25s ease;
}

.nav-inner {
  max-width: 1129px;
  height: 100%;
  margin: 0 auto;
  padding: 0 20px;
  box-sizing: content-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-mark {
  position: relative;
  width: 32px;
  height: 32px;
  overflow: hidden;
}

.logo-clip {
  position: absolute;
  inset: 20.31% 9.38%;
  overflow: hidden;
}

.logo-bleed {
  position: absolute;
  inset: -6.41% -6.39% -10.58% -7.17%;
}

.logo-bleed img {
  width: 100%;
  height: 100%;
}

.logo-text {
  font-family: var(--font-en);
  font-weight: 700;
  font-size: 24px;
  line-height: 1.25;
  color: var(--c-text);
}

.right,
.links,
.controls {
  display: flex;
  align-items: center;
  gap: 40px;
}

.link {
  position: relative;
  font-size: 16px;
  line-height: 1.5;
  color: var(--c-nav-link);
  transition: color 0.2s ease;
}

/* underline that grows from the centre on hover / active */
.link::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -6px;
  height: 2px;
  border-radius: 2px;
  background: var(--c-accent);
  transform: scaleX(0);
  transition: transform 0.25s ease;
}

.link:hover::after,
.link.active::after {
  transform: scaleX(1);
}

.link.active {
  font-weight: 700;
  color: var(--c-text);
}

.link:hover {
  color: var(--c-accent);
}

.lang {
  font-size: 16px;
  line-height: 1.5;
  color: var(--c-nav-link);
}

.lang-btn {
  transition: color 0.2s ease;
}

.lang-btn:hover,
.lang-btn.current {
  color: var(--c-accent);
}

.theme-toggle {
  --knob-travel: 50px; /* 89 − 8×2 − 23：圓鈕從左滑到右的距離 */
  position: relative;
  width: 89px;
  height: 35px;
  border-radius: 40px;
  overflow: hidden;
  background: var(--c-primary);
  flex-shrink: 0;
  isolation: isolate;
}

/* 深色底（漸層無法直接 transition，用疊層淡入） */
.theme-toggle::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(180deg, #8ec2ff 0%, #6749ff 100%);
  opacity: 0;
  transition: opacity 0.4s ease;
}

.theme-toggle.dark::before {
  opacity: 1;
}

.toggle-knob {
  position: absolute;
  left: 8px;
  top: 6px;
  width: 23px;
  height: 23px;
  transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); /* 略帶回彈 */
}

.theme-toggle.dark .toggle-knob {
  transform: translateX(var(--knob-travel));
}

.theme-toggle:active .toggle-knob {
  width: 27px; /* 按下時圓鈕稍微拉長，像實體開關 */
}

.theme-toggle.dark:active .toggle-knob {
  margin-left: -4px;
}

.toggle-dot {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.toggle-icon {
  position: absolute;
  left: 3.29px;
  top: 4.11px;
  width: 16.429px;
  height: 16.429px;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.theme-toggle.dark .toggle-icon {
  transform: rotate(360deg);
}

.toggle-label {
  position: absolute;
  top: 0;
  width: 44px;
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  color: #fff;
  transition: opacity 0.3s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Light 在右側、Dark 在左側；未選中的一側淡出並往圓鈕方向退開 */
.label-light {
  left: 36px;
}

.label-dark {
  left: 9px;
  opacity: 0;
  transform: translateX(12px);
}

.theme-toggle.dark .label-light {
  opacity: 0;
  transform: translateX(-12px);
}

.theme-toggle.dark .label-dark {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .theme-toggle::before,
  .toggle-knob,
  .toggle-icon,
  .toggle-label {
    transition: none;
  }
}

/* 手機版：不用漢堡選單，直接展開成兩排固定在畫面最上方
   第一排 Logo＋語言＋主題開關，第二排三個連結平均分布 */
@media (max-width: 900px) {
  .nav {
    height: auto;
  }

  .nav-inner {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-template-areas:
      "logo controls"
      "links links";
    align-items: center;
    padding: 0 16px;
  }

  .right {
    display: contents;
  }

  .logo {
    grid-area: logo;
    height: 60px;
  }

  .controls {
    grid-area: controls;
    gap: 16px;
  }

  .links {
    grid-area: links;
    justify-content: space-around;
    gap: 0;
    height: 44px;
    margin: 0 -16px;
    border-top: 1px solid var(--c-border, rgba(0, 0, 0, 0.06));
  }

  .link {
    font-size: 15px;
    -webkit-tap-highlight-color: transparent;
  }

  .link::after {
    bottom: -4px;
  }

  /* 觸控裝置點擊後 :hover 會殘留，只顯示目前頁面的標示 */
  .link:hover {
    color: var(--c-nav-link);
  }
  .link:hover::after {
    transform: scaleX(0);
  }
  .link.active,
  .link.active:hover {
    color: var(--c-text);
  }
  .link.active::after {
    transform: scaleX(1);
  }

  /* 加大 CH / EN 的點擊範圍 */
  .lang-btn {
    padding: 8px 2px;
  }
}

@media (max-width: 360px) {
  .logo-text {
    font-size: 20px;
  }

  .controls {
    gap: 10px;
  }
}
</style>
