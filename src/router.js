import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import { useLocale } from './composables/useLocale'
import { getProject } from './data/projects'

// Hash history so the built site works on any static host (GitHub Pages etc.)
// without server-side rewrite rules.
//
// The language lives in the URL:  /#/  /#/works/:slug        → 中文
//                                 /#/en  /#/en/works/:slug   → English
// Links use route *names* (e.g. { name: 'project', params: { slug } }); Vue Router
// keeps the parent's optional :lang param, so they stay in the current language.
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/:lang(en)?',
      children: [
        { path: '', name: 'home', component: HomeView },
        {
          path: 'works/:slug',
          name: 'project',
          component: () => import('./views/ProjectView.vue'),
          props: (route) => ({ slug: route.params.slug }),
        },
      ],
    },
    // 舊網址相容：作品 slug 由 presto（拼錯）改為 pretso，已分享出去的連結自動轉到新網址
    { path: '/:lang(en)?/works/presto', redirect: (to) => `${to.params.lang ? '/en' : ''}/works/pretso` },
    // unknown paths → home page in the same language
    { path: '/:pathMatch(.*)*', redirect: (to) => (/^\/en(\/|$)/.test(to.path) ? '/en' : '/') },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    // switching CH / EN on the same page keeps the scroll position
    if (to.name === from.name && to.params.slug === from.params.slug && to.params.lang !== from.params.lang) return false
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    // new page: jump to the top instantly. A smooth scroll (html has scroll-behavior: smooth)
    // would sweep past the lower sections and play their fade-ins before you get there.
    return { top: 0, behavior: 'instant' }
  },
})

const { setLocale } = useLocale()
// block body on purpose: a guard's return value is treated as a redirect
router.beforeEach((to) => {
  setLocale(to.params.lang === 'en' ? 'en' : 'zh')
})

// 切換頁面時更新分頁標題，例如「車隊 2.0 管理系統 | Tracy's Portfolio」（中英文各自對應）
const SITE_TITLE = "Tracy's Portfolio"
router.afterEach((to) => {
  const project = to.name === 'project' && getProject(to.params.slug, to.params.lang === 'en' ? 'en' : 'zh')
  document.title = project ? `${project.navTitle} | ${SITE_TITLE}` : SITE_TITLE
})

export default router
