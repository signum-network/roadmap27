import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Absolute base URL for the link-preview tags in index.html (%VITE_SITE_URL%).
// Set VITE_SITE_URL to override; on Vercel it falls back to the production domain.
const prod = process.env.VERCEL_PROJECT_PRODUCTION_URL
process.env.VITE_SITE_URL = (process.env.VITE_SITE_URL ?? (prod ? `https://${prod}` : '')).replace(/\/$/, '')

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
})
