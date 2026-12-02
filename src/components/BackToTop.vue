<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()

const visible = ref(false)
const onScroll = () => (visible.value = window.scrollY > 600)

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <Transition name="fade">
    <button v-show="visible" class="to-top" :aria-label="t('backToTop')" @click="toTop">↑</button>
  </Transition>
</template>

<style scoped>
.to-top {
  position: fixed;
  right: 32px;
  bottom: 32px;
  z-index: 40;
  width: 48px;
  height: 48px;
  border-radius: 24px;
  border: 1px solid #821fd1;
  background: var(--c-surface);
  color: var(--c-accent);
  font-family: var(--font-en);
  font-size: 24px;
  line-height: 1;
  letter-spacing: 1.2px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.to-top:hover {
  background: var(--c-primary);
  color: #fff;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 手機：縮小按鈕並避開底部安全區域（iPhone 底部橫條） */
@media (max-width: 767.98px) {
  .to-top {
    right: 16px;
    bottom: calc(16px + env(safe-area-inset-bottom, 0px));
    width: 40px;
    height: 40px;
    border-radius: 20px;
    font-size: 20px;
  }
}
</style>
