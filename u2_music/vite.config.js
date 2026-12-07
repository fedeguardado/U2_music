import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Proxy para "pnpm dev": /itunes/search?... -> https://itunes.apple.com/search?...
    proxy: {
      '/itunes': {
        target: 'https://itunes.apple.com',
        changeOrigin: true,
        rewrite: (ruta) => ruta.replace(/^\/itunes/, ''),
      },
    },
  },
})
