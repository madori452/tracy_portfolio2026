<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTheme } from "../composables/useTheme";
import { useLocale } from "../composables/useLocale";

const { theme, toggleTheme } = useTheme();
const { locale, t } = useLocale();
const route = useRoute();
const router = useRouter();
const menuOpen = ref(false);

const art = computed(() => `/assets/hero-${theme.value}`);

// Drop your resume PDF into /public as resume.pdf
const links = computed(() => [
  { label: t("nav.about"), to: { name: "home", hash: "#about" }, key: "about" },
  { label: t("nav.works"), to: { name: "home", hash: "#works" }, key: "works" },
  { label: t("nav.resume"), href: "/resume.pdf", key: "resume" },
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

watch(
  () => route.fullPath,
  () => (menuOpen.value = false),
);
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

        <button
          class="theme-toggle"
          :class="theme"
          :aria-label="theme === 'dark' ? t('nav.toLight') : t('nav.toDark')"
          @click="toggleTheme"
        >
          <img class="toggle-dot" :src="`${art}/toggle-dot.svg`" alt="" />
          <img class="toggle-icon" :src="`${art}/keyboard.png`" alt="" />
          <span class="toggle-label">{{
            theme === "dark" ? "Dark" : "Light"
          }}</span>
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
  position: relative;
  width: 89px;
  height: 35px;
  border-radius: 40px;
  overflow: hidden;
  background: var(--c-primary);
  flex-shrink: 0;
}

.theme-toggle.dark {
  background: linear-gradient(180deg, #8ec2ff 0%, #6749ff 100%);
}

.toggle-dot {
  position: absolute;
  left: 8px;
  top: 6px;
  width: 23px;
  height: 23px;
  transition: transform 0.25s ease;
}

.toggle-icon {
  position: absolute;
  left: 11.29px;
  top: 10.11px;
  width: 16.429px;
  height: 16.429px;
  object-fit: cover;
}

.toggle-label {
  position: absolute;
  left: 36px;
  top: 0;
  width: 44px;
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  color: #fff;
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
    flex-direction: column;
    gap: 20px;
    padding: 24px 20px 28px;
    background: var(--c-nav-bg);
    box-shadow: var(--nav-shadow);
    display: none;
  }

  .links.open {
    display: flex;
  }
}
</style>
