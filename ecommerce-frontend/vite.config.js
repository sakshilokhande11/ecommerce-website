import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://ecommerce-2-8qzj.onrender.com'
      },
      '/images': {
        target: 'https://ecommerce-2-8qzj.onrender.com'
      }
    }
  }
})