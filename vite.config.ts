import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * GitHub Pages serves 404.html for unknown paths. Shipping a copy of the SPA
 * shell there lets browser routing resolve deep links like /Good-heart/shop.
 */
const githubPagesSpaFallback = (): Plugin => ({
  name: 'github-pages-spa-fallback',
  apply: 'build',
  closeBundle() {
    copyFileSync(resolve('dist/index.html'), resolve('dist/404.html'))
  },
})

export default defineConfig({
  base: '/Good-heart/',
  plugins: [react(), tailwindcss(), githubPagesSpaFallback()],
})
