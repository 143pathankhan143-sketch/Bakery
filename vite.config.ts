import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  preview: {
    allowedHosts: true,
  },
  build: {
    target: 'es2022',
    // The 3D bundle is intentionally one big lazy chunk; keep the warning threshold realistic.
    chunkSizeWarningLimit: 1600,
  },
})
