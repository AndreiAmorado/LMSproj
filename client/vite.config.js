import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    allowedHosts: ["lms-frontend-test.jcic.online"]
  },
  plugins: [
    react(),
    tailwindcss()
  ],
})
