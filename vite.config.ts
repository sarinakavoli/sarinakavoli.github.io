/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const sharedHead = (): Plugin => ({
  name: 'sharedHead',
  transformIndexHtml(html) {
    const file = resolve(__dirname, 'src/head.html')
    if (!existsSync(file)) return html
    return html.replace('<!--shared-head-->', readFileSync(file, 'utf-8'))
  },
})

export default defineConfig({
  base: '/',
  plugins: [react(), sharedHead()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        projects: resolve(__dirname, 'projects/index.html'),
        experience: resolve(__dirname, 'experience/index.html'),
        skills: resolve(__dirname, 'skills/index.html'),
        project: resolve(__dirname, 'project/index.html'),
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['vitest.setup.ts'],
  },
})
