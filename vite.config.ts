import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { prerender } from './prerender'

export default defineConfig({
  plugins: [react(), tailwindcss(), prerender()],
})
