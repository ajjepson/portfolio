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
        characterArt: resolve(fileURLToPath(new URL('.', import.meta.url)), 'character-art/index.html'),
        pixelArt: resolve(fileURLToPath(new URL('.', import.meta.url)), 'pixel-art/index.html'),
        gameDesign: resolve(fileURLToPath(new URL('.', import.meta.url)), 'game-design/index.html'),
        music: resolve(fileURLToPath(new URL('.', import.meta.url)), 'music/index.html'),
      },
    },
  },
})
