<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import DeviceMockup from '../DeviceMockup.vue'
import { getCategories, getProjects } from '../../data/projects'
import { useLocale } from '../../composables/useLocale'

// “返回 My Works” on a project page links back with ?tab=<category>
const route = useRoute()
const { locale, t } = useLocale()
const categories = computed(() => getCategories(locale.value))
const isTab = (tab) => categories.value.some((c) => c.key === tab)
const active = ref(isTab(route.query.tab) ? route.query.tab : 'frontend')
watch(
  () => route.query.tab,
  (tab) => isTab(tab) && (active.value = tab),
)
const list = computed(() => getProjects(locale.value).filter((p) => p.category === active.value))

// Keyboard support for the tab list (← / →)
function onKey(e, i) {
  const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
  if (!dir) return
  const next = (i + dir + categories.value.length) % categories.value.length
  active.value = categories.value[next].key
  e.currentTarget.parentElement.children[next].focus()
}
</script>

<template>
  <section class="works" id="works">
    <h2 v-reveal="'down'" class="section-title heading">My Works</h2>

    <div v-reveal="{ delay: 0.1 }" class="tabs" role="tablist" :aria-label="t('works.categoriesLabel')">
      <button
        v-for="(c, i) in categories"
        :key="c.key"
        role="tab"
        class="tab"
        :class="{ active: active === c.key }"
        :aria-selected="active === c.key"
        :tabindex="active === c.key ? 0 : -1"
        @click="active = c.key"
        @keydown="onKey($event, i)"
      >
        {{ c.label }}
      </button>
    </div>

    <Transition name="swap" mode="out-in">
      <div :key="active" role="tabpanel" class="rows">
        <article
          v-for="(p, i) in list"
          :key="p.slug"
          v-reveal="'scale'"
          class="row"
          :class="[p.category, { flip: (i + (active === 'frontend' ? 0 : 1)) % 2 === 1 }]"
        >
          <div class="text">
            <h3 class="title">{{ p.card.title }}</h3>
            <div class="tags">
              <span v-for="t in p.card.tags" :key="t" class="tag">{{ t }}</span>
            </div>
            <div class="desc">
              <p v-for="line in p.card.desc" :key="line">{{ line }}</p>
            </div>
            <RouterLink :to="{ name: 'project', params: { slug: p.slug } }" class="btn-outline">{{ t('works.more') }}</RouterLink>
          </div>

          <RouterLink
            :to="{ name: 'project', params: { slug: p.slug } }"
            class="panel"
            :style="{ background: p.card.panel.bg }"
            :aria-label="`${p.card.title} — ${t('works.more')}`"
            tabindex="-1"
          >
            <div v-if="p.card.panel.device === 'image'" class="shot">
              <img :src="p.card.panel.src" alt="" loading="lazy" />
            </div>
            <DeviceMockup
              v-else
              class="device"
              :class="[p.card.panel.device, p.card.panel.imac]"
              :kind="p.card.panel.device"
              :imac="p.card.panel.imac"
              :screen="p.card.panel.screen"
              :interactive="false"
            />
            <!-- 前端作品圖為重新設計的去識別化畫面 -->
            <span v-if="p.category === 'frontend'" class="mock-note">{{ t('project.mockupNote') }}</span>
          </RouterLink>
        </article>
      </div>
    </Transition>
  </section>
</template>

<style scoped>
.works {
  background: var(--c-bg);
}

.heading {
  height: 130px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tabs {
  display: flex;
  height: 85px;
  padding: 12px 16px;
  border: 1px solid rgba(196, 191, 207, 0.24);
  border-radius: 12px;
  background: var(--c-surface);
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 1;
}

.tab {
  flex: 1;
  border-radius: 8px;
  font-size: 24px;
  line-height: 30px;
  color: var(--c-text);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.tab:hover:not(.active) {
  color: var(--c-accent);
}

.tab.active {
  background: var(--c-primary);
  color: #fff;
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  background: var(--c-bg);
  overflow: hidden;
}

.text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 28px;
  width: 100%;
  max-width: 532px;
  justify-self: end;
  margin-right: 100px;
  padding: 48px 0;
}

.row.flip .text {
  order: 2;
  justify-self: start;
  margin: 0 0 0 100px;
  max-width: 592px;
}

.row.flip .panel {
  order: 1;
}

.title {
  font-size: 24px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.desc {
  font-size: 18px;
  line-height: 1.5;
  letter-spacing: 0.36px;
}

.row.ai .desc,
.row.uiux .desc {
  font-size: 20px;
  line-height: 1.75;
  letter-spacing: 0;
}

.panel {
  position: relative;
  aspect-ratio: 720 / 644;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.device {
  transition: transform 0.4s ease;
}

.row:hover .device,
.row:hover .shot,
.panel:hover .device,
.panel:hover .shot {
  transform: scale(1.03);
}

/* device widths as a share of the 720px panel */
.device.phone {
  width: 33.02%;
}
.device.framed {
  width: 76.67%;
}
.device.cover {
  width: 63.01%;
}

.shot {
  position: relative;
  width: 88.89%;
  height: 88.2%;
  border: 2px solid var(--c-border);
  border-radius: 20px;
  overflow: hidden;
  transition: transform 0.4s ease;
}

.shot img {
  position: absolute;
  left: -3.9%;
  top: -2.33%;
  width: 109.01%;
  height: 102.33%;
}

/* “此為重新設計去識別化圖片…” 標示在作品圖底部 */
.mock-note {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
  /* 底色為淺～深的 periwinkle，深淺模式都用深色字；0.9 讓最深的底色也有足夠對比（約 5:1） */
  color: rgba(6, 30, 47, 0.9);
}

.swap-enter-active,
.swap-leave-active {
  transition: opacity 0.2s ease;
}
.swap-enter-from,
.swap-leave-to {
  opacity: 0;
}

@media (max-width: 1200px) {
  .text,
  .row.flip .text {
    margin: 0 48px;
    justify-self: stretch;
  }
}

@media (max-width: 900px) {
  .row {
    grid-template-columns: 1fr;
  }
  .text,
  .row.flip .text {
    order: 2;
    max-width: none;
    margin: 0;
    padding: 32px var(--gutter) 56px;
  }
  .panel,
  .row.flip .panel {
    order: 1;
  }
  .heading {
    height: auto;
    padding: 48px 0 28px;
  }
  /* 分類標籤：不換行，高度自動，與下方作品圖留出間距 */
  .tabs {
    height: auto;
    gap: 4px;
    padding: 6px;
    margin: 0 var(--gutter) 24px;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .tabs::-webkit-scrollbar {
    display: none;
  }
  .tab {
    flex: 1 0 auto;
    padding: 10px 12px;
    font-size: 15px;
    line-height: 1.4;
    white-space: nowrap;
    -webkit-tap-highlight-color: transparent;
  }
  /* 觸控裝置點擊後 :hover 會殘留，手機版不套用 hover 顏色 */
  .tab:hover:not(.active) {
    color: var(--c-text);
  }
  .title {
    font-size: 22px;
  }
  .text {
    gap: 20px;
  }
  .tags {
    gap: 8px;
  }
  .desc,
  .row.ai .desc,
  .row.uiux .desc {
    font-size: 16px;
  }
  .mock-note {
    bottom: 10px;
    font-size: 12px;
  }
}
</style>
