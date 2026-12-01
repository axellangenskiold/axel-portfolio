import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from https://axellangenskiold.github.io/axel-portfolio/
export default defineConfig({
  base: '/axel-portfolio/',
  plugins: [react()],
})
