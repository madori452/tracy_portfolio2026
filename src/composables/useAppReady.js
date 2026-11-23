import { ref } from 'vue'

// Becomes true once the loading screen starts to fade out.
// Entrance animations (e.g. the hero typewriter) wait for it so they aren't hidden behind the loader.
export const appReady = ref(false)
