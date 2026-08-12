import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages の project site (https://champierre.github.io/vuejs-tutorial/)
// に配置するため base をリポジトリ名に合わせる。
export default defineConfig({
  plugins: [vue()],
  base: '/vuejs-tutorial/',
})
