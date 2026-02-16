import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // The magic wand

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Tell Vite to use the magic wand
  ],
})