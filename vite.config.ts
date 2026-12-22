import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  define: { __BUILD_YEAR__: new Date().getFullYear() },
  plugins: [react(), tailwindcss()],
})
