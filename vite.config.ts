import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative asset paths so the built app works from any path:
  // server.py (http://127.0.0.1:8765/) and GitHub Pages alike.
  base: './',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://127.0.0.1:8765',
    },
  },
  preview: {
    port: 4173,
  },
  build: {
    outDir: 'dist',
  },
})
