import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // 1. Tambahkan baris import ini

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 2. Tambahkan fungsi ini di dalam array plugins
  ],
})
