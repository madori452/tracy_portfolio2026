import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // 使用相對路徑，讓網站可部署在 GitHub Pages 子路徑（/tracy_portfolio2026/）或自訂網域
  base: './',
})
