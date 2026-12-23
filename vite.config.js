import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),  tailwindcss()],
  build: {
    rollupOptions: {
      input: { main: 'index.html', sw: 'src/sw.js' },
      output: {
        // The service worker needs a fixed file name at the site root
        entryFileNames: chunk => chunk.name === 'sw' ? 'sw.js' : 'assets/[name]-[hash].js'
      }
    }
  },
})
