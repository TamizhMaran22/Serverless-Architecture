import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Local development: proxy /api to the deployed API so no CORS setup is needed.
//   DEV_API_URL=https://<ApiId>.execute-api.ap-south-1.amazonaws.com npm run dev
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': { target: process.env.DEV_API_URL || 'http://localhost:3000', changeOrigin: true, secure: true },
    },
  },
})
