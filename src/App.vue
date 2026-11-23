<script setup>
import SiteNav from './components/SiteNav.vue'
import SiteFooter from './components/SiteFooter.vue'
import BackToTop from './components/BackToTop.vue'
import LoadingScreen from './components/LoadingScreen.vue'
</script>

<template>
  <LoadingScreen />
  <SiteNav />
  <main>
    <RouterView />
  </main>
  <SiteFooter />
  <BackToTop />
</template>
