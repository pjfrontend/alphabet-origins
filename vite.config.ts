/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `base: './'` + HashRouter means the built site works from any sub-path
// (e.g. https://<user>.github.io/alphabet-origins/) with no extra config.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    // Same output folder the CRA setup used, so GitHub Pages "serve from /docs" keeps working.
    outDir: 'docs',
    emptyOutDir: true,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.ts'],
    css: false,
  },
})
