import { copyFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'gh-pages-spa-fallback',
      closeBundle() {
        const distDir = fileURLToPath(new URL('./dist', import.meta.url))
        copyFileSync(resolve(distDir, 'index.html'), resolve(distDir, '404.html'))
        writeFileSync(resolve(distDir, '.nojekyll'), '')
      },
    },
  ],
  base: '/w13-classproject/',
})
