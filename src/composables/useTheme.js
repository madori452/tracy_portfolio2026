import { ref, watch } from 'vue'

// 主題直接跟隨系統深淺色模式，不存進 localStorage。
// 導覽列的切換只影響這次瀏覽；系統模式改變時會即時跟著切換。
const media = matchMedia('(prefers-color-scheme: dark)')
const theme = ref(media.matches ? 'dark' : 'light')

media.addEventListener('change', (e) => {
  theme.value = e.matches ? 'dark' : 'light'
})

watch(theme, (value) => {
  document.documentElement.dataset.theme = value
})

export function useTheme() {
  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }
  return { theme, toggleTheme }
}
