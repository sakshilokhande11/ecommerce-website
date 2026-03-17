import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: ' https://ecommerce-website-3lyw.onrender.com'
      },
      '/images': {
        target: ' https://ecommerce-website-3lyw.onrender.com'
      }
    }
  }
})