import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Deployed on Vercel at the domain root; vercel.json rewrites deep links to the SPA.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
