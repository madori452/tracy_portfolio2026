<script setup>
import SiteNav from './components/SiteNav.vue'
import SiteFooter from './components/SiteFooter.vue'
import BackToTop from './components/BackToTop.vue'
</script>

<template>
  <SiteNav />
  <main>
    <RouterView />
  </main>
  <SiteFooter />
  <BackToTop />
</template>
