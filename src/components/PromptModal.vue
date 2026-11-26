<script setup>
/**
 * 顯示完整 Prompt 的對話框。
 * 使用原生 <dialog>：showModal() 內建焦點鎖定與 Esc 關閉；點背景也會關閉。
 */
import { onBeforeUnmount, ref, watch } from 'vue'
import { useLocale } from '../composables/useLocale'

const props = defineProps({
  open: { type: Boolean, default: false },
  // { intro: string[], body: string }
  prompt: { type: Object, required: true },
})
const emit = defineEmits(['close'])
const { t } = useLocale()

const dialog = ref(null)
const copied = ref(false)
let copiedTimer = null

watch(
  () => props.open,
  (open) => {
    const el = dialog.value
    if (!el) return
    if (open && !el.open) {
      el.showModal()
      document.documentElement.style.overflow = 'hidden' // 開啟時背景不捲動
    } else if (!open && el.open) {
      el.close()
    }
  },
  { flush: 'post' },
)

// 由 Esc / 關閉按鈕 / 點背景觸發的 close 事件
function onClose() {
  document.documentElement.style.overflow = ''
  copied.value = false
  emit('close')
}

// 點到 dialog 本身（背景區域）才關閉，點內容不關
function onBackdrop(e) {
  if (e.target === dialog.value) dialog.value.close()
}

async function copy() {
  try {
    await navigator.clipboard.writeText(props.prompt.body)
    copied.value = true
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => (copied.value = false), 2000)
  } catch {
    /* 剪貼簿不可用時（例如非 https），使用者仍可手動選取文字 */
  }
}

onBeforeUnmount(() => {
  clearTimeout(copiedTimer)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <dialog ref="dialog" class="prompt-modal" aria-labelledby="prompt-modal-title" @close="onClose" @click="onBackdrop">
    <div class="panel">
      <header class="head">
        <h2 id="prompt-modal-title" class="title">{{ t('project.promptTitle') }}</h2>
        <button class="close" type="button" :aria-label="t('project.close')" @click="dialog.close()">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
          </svg>
        </button>
      </header>

      <div class="scroll">
        <p class="intro">
          <span v-for="line in prompt.intro" :key="line">{{ line }}</span>
        </p>
        <pre class="code">{{ prompt.body }}</pre>
      </div>

      <footer class="foot">
        <button class="copy" type="button" @click="copy">
          {{ copied ? t('project.copied') : t('project.copy') }}
        </button>
        <span class="sr-only" aria-live="polite">{{ copied ? t('project.copied') : '' }}</span>
      </footer>
    </div>
  </dialog>
</template>

<style scoped>
.prompt-modal {
  width: min(720px, calc(100% - 32px));
  max-height: min(84vh, 860px);
  padding: 0;
  border: 0;
  border-radius: 24px;
  background: var(--c-surface);
  color: var(--c-text);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25);
  overflow: hidden;
}

.prompt-modal[open] {
  display: flex;
  animation: modal-in 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.prompt-modal::backdrop {
  background: rgba(10, 8, 30, 0.55);
  backdrop-filter: blur(4px);
  animation: backdrop-in 0.3s ease;
}

@keyframes modal-in {
  from {
    opacity: 0;
    transform: translateY(24px) scale(0.97);
  }
}

@keyframes backdrop-in {
  from {
    opacity: 0;
  }
}

.panel {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 0;
}

.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 24px 28px 16px;
  border-bottom: 1px solid var(--c-border);
}

.title {
  font-size: 24px;
  color: var(--c-accent);
}

.close {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: var(--c-text-muted);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.close:hover,
.close:focus-visible {
  background: var(--c-bg);
  color: var(--c-text);
}

.scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 20px 28px;
}

.intro {
  margin-bottom: 16px;
  font-size: 16px;
  line-height: 1.7;
  color: var(--c-text-muted);
}

.intro span {
  display: block;
}

.code {
  margin: 0;
  padding: 20px 22px;
  border-radius: 16px;
  background: var(--c-bg);
  font-family: inherit;
  font-size: 15px;
  line-height: 1.8;
  white-space: pre-wrap;
  word-break: break-word;
  user-select: text;
}

.foot {
  display: flex;
  justify-content: flex-end;
  padding: 16px 28px 24px;
  border-top: 1px solid var(--c-border);
}

.copy {
  min-width: 140px;
  height: 48px;
  padding: 0 24px;
  border-radius: 40px;
  background: var(--grad-cta);
  color: #fff;
  font-weight: 700;
  font-size: 16px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.copy:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(131, 30, 210, 0.3);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@media (max-width: 768px) {
  .head {
    padding: 18px 20px 12px;
  }
  .title {
    font-size: 20px;
  }
  .scroll {
    padding: 16px 20px;
  }
  .code {
    padding: 16px;
    font-size: 14px;
  }
  .foot {
    padding: 12px 20px 18px;
  }
  .copy {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .prompt-modal[open],
  .prompt-modal::backdrop {
    animation: none;
  }
}
</style>
