import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // The 3D stage chunk (three.js + React Three Fiber) is ~960 kB minified
    // (~265 kB gzip). It is lazy-loaded only when a product stage mounts,
    // so it never blocks first paint — hence the higher warning limit.
    chunkSizeWarningLimit: 1000,
  },
})
