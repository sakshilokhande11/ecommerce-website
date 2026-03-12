import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://render.com/docs/web-services#port-binding'
      },
      '/images': {
        target: 'https://render.com/docs/web-services#port-binding'
      }
    }
  }
})