import { computed, ref, watch } from 'vue'
import messages from '../i18n/messages'

// index.html decides the starting locale before first paint (?lang=, saved choice,
// then browser language) and writes it to <html lang>.
const htmlLang = { zh: 'zh-Hant', en: 'en' }
const locale = ref(document.documentElement.lang === 'en' ? 'en' : 'zh')

watch(locale, (value) => {
  document.documentElement.lang = htmlLang[value]
  try {
    localStorage.setItem('locale', value)
  } catch {
    /* storage unavailable — language still applies for this visit */
  }
})

// t('nav.about') → string / array / object from the current locale's messages
function lookup(key, lang) {
  return key.split('.').reduce((o, k) => (o == null ? o : o[k]), messages[lang])
}

export function useLocale() {
  const t = (key) => lookup(key, locale.value) ?? lookup(key, 'zh') ?? key
  const setLocale = (value) => (locale.value = value)
  const isEn = computed(() => locale.value === 'en')
  return { locale, isEn, t, setLocale }
}
