import { computed, ref, watch } from 'vue'
import messages from '../i18n/messages'

// The URL decides the language (/#/en/... = English, otherwise 中文).
// index.html sets <html lang> from the URL before first paint; the router keeps it in sync.
const htmlLang = { zh: 'zh-Hant', en: 'en' }
const locale = ref(document.documentElement.lang === 'en' ? 'en' : 'zh')

watch(locale, (value) => (document.documentElement.lang = htmlLang[value]))

// t('nav.about') → string / array / object from the current locale's messages
function lookup(key, lang) {
  return key.split('.').reduce((o, k) => (o == null ? o : o[k]), messages[lang])
}

export function useLocale() {
  const t = (key) => lookup(key, locale.value) ?? lookup(key, 'zh') ?? key
  // only the router should call this; to change language, navigate (see SiteNav)
  const setLocale = (value) => (locale.value = value)
  const isEn = computed(() => locale.value === 'en')
  return { locale, isEn, t, setLocale }
}
