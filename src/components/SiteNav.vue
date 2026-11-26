<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTheme } from "../composables/useTheme";
import { useLocale } from "../composables/useLocale";
import resumeZh from "../resume/rsume_zh.pdf?url";
import resumeEn from "../resume/rsume_en.pdf?url";

const { theme, toggleTheme } = useTheme();
const { locale, t } = useLocale();
const route = useRoute();
const router = useRouter();
const menuOpen = ref(false);

const art = computed(() => `/assets/hero-${theme.value}`);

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

const activeKey = computed(() =>
  route.name === "project" ? "works" : "about",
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

const closeMenu = () => (menuOpen.value = false);

watch(() => route.fullPath, closeMenu);

// 手機選單打開時鎖住背景頁面捲動
watch(menuOpen, (open) => {
  document.documentElement.style.overflow = open ? "hidden" : "";
});

function onKeydown(e) {
  if (e.key === "Escape") closeMenu();
}

// 視窗放大回桌機版面時自動關閉選單
const desktopMq =
  typeof window !== "undefined" ? window.matchMedia("(min-width: 901px)") : null;
function onMqChange(e) {
  if (e.matches) closeMenu();
}

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
  desktopMq?.addEventListener("change", onMqChange);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeydown);
  desktopMq?.removeEventListener("change", onMqChange);
  document.documentElement.style.overflow = "";
});
</script>

<template>
  <header class="nav">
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

      <button
        class="menu-btn"
        :class="{ open: menuOpen }"
        :aria-expanded="menuOpen"
        aria-controls="site-links"
        @click="menuOpen = !menuOpen"
      >
        <span class="sr-only">{{ t("nav.menu") }}</span>
        <span class="bar" /><span class="bar" /><span class="bar" />
      </button>

      <nav id="site-links" class="links" :class="{ open: menuOpen }">
        <template v-for="link in links" :key="link.key">
          <RouterLink
            v-if="link.to"
            :to="link.to"
            class="link"
            :class="{ active: activeKey === link.key }"
            @click="closeMenu"
          >
            {{ link.label }}
          </RouterLink>
          <a
            v-else
            :href="link.href"
            class="link"
            target="_blank"
            rel="noopener"
            @click="closeMenu"
          >
            {{ link.label }}
          </a>
        </template>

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
      </nav>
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

.links {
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

.menu-btn {
  display: none;
  width: 40px;
  height: 40px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
}

.bar {
  width: 22px;
  height: 2px;
  border-radius: 2px;
  background: var(--c-text);
  transition:
    transform 0.25s ease,
    opacity 0.2s ease;
}

/* 漢堡圖示 → ✕ */
.menu-btn.open .bar:nth-child(2) {
  transform: translateY(7px) rotate(45deg);
}
.menu-btn.open .bar:nth-child(3) {
  opacity: 0;
}
.menu-btn.open .bar:nth-child(4) {
  transform: translateY(-7px) rotate(-45deg);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}

@media (max-width: 900px) {
  .menu-btn {
    display: flex;
  }

  .links {
    position: absolute;
    top: 80px;
    left: 0;
    right: 0;
    height: calc(100vh - 80px);
    height: calc(100dvh - 80px);
    overflow-y: auto;
    overscroll-behavior: contain;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 8px 0 calc(40px + env(safe-area-inset-bottom));
    background: var(--c-nav-bg);
    border-top: 1px solid var(--c-border, rgba(0, 0, 0, 0.06));
    /* 隱藏狀態：保留在版面中，開關都能淡入淡出 */
    opacity: 0;
    visibility: hidden;
    transition:
      opacity 0.25s ease,
      visibility 0s linear 0.25s;
  }

  .links.open {
    opacity: 1;
    visibility: visible;
    transition: opacity 0.25s ease;
  }

  /* 項目依序往上浮現 */
  .links > * {
    opacity: 0;
    transform: translateY(8px);
    transition:
      opacity 0.3s ease,
      transform 0.3s ease;
  }

  .links.open > * {
    opacity: 1;
    transform: none;
  }

  .links.open > :nth-child(1) { transition-delay: 0.04s; }
  .links.open > :nth-child(2) { transition-delay: 0.08s; }
  .links.open > :nth-child(3) { transition-delay: 0.12s; }
  .links.open > :nth-child(4) { transition-delay: 0.16s; }
  .links.open > :nth-child(5) { transition-delay: 0.2s; }

  @media (prefers-reduced-motion: reduce) {
    .links,
    .links > *,
    .bar {
      transition: none !important;
    }
  }

  /* 滿版列表與分隔線 */
  .link {
    display: block;
    padding: 18px 20px;
    font-size: 17px;
    border-bottom: 1px solid var(--c-border, rgba(0, 0, 0, 0.08));
    -webkit-tap-highlight-color: transparent;
  }

  .link:active {
    background: var(--c-border, rgba(0, 0, 0, 0.04));
  }

  /* 目前頁面：左側紫色短線取代底線 */
  .link::after {
    left: 0;
    right: auto;
    top: 18px;
    bottom: 18px;
    width: 3px;
    height: auto;
    transform: scaleY(0);
  }

  /* 觸控裝置點擊後 :hover 會殘留，只顯示目前頁面的標示 */
  .link:hover::after {
    transform: scaleY(0);
  }
  .link:hover {
    color: var(--c-nav-link);
  }
  .link.active,
  .link.active:hover {
    color: var(--c-text);
  }
  .link.active::after {
    transform: scaleY(1);
  }

  .lang {
    padding: 20px 20px 0;
  }

  /* 加大 CH / EN 的點擊範圍 */
  .lang-btn {
    padding: 8px 4px;
  }

  .theme-toggle {
    margin: 16px 20px 0;
    align-self: flex-start;
  }
}
</style>
