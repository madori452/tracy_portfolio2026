import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { countUp, reveal } from './directives/motion'
import './styles/base.css'

createApp(App).use(router).directive('reveal', reveal).directive('count-up', countUp).mount('#app')
