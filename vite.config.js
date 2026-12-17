import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(fileURLToPath(new URL('.', import.meta.url)), 'index.html'),
        animation: resolve(fileURLToPath(new URL('.', import.meta.url)), 'animation/index.html'),
        art: resolve(fileURLToPath(new URL('.', import.meta.url)), 'art/index.html'),
        contact: resolve(fileURLToPath(new URL('.', import.meta.url)), 'contact/index.html'),
      },
    },
  },
})
