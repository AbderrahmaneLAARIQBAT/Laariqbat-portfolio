import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves this project site from /Laariqbat-portfolio/.
// Local dev/preview stays at / unless VITE_BASE is set.
export default defineConfig(({ command }) => ({
  base: process.env.VITE_BASE ?? (command === 'build' ? '/Laariqbat-portfolio/' : '/'),
  plugins: [react(), tailwindcss()],
}))
