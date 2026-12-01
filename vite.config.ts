import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 部署到 GitHub Pages 时，把 base 改成 '/你的仓库名/'
// 本地开发用 '/' 即可，不影响
export default defineConfig({
  base: './', // 相对路径，GitHub Pages 仓库页可直接用，无需改仓库名
  plugins: [react()],
})
