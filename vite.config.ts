import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Absolute base URL for the link-preview tags in index.html (%VITE_SITE_URL%).
// Set VITE_SITE_URL to override; otherwise Vercel's production domain, otherwise the known one.
// Always absolute: crawlers do not resolve relative og:image URLs reliably.
const prod = process.env.VERCEL_PROJECT_PRODUCTION_URL
process.env.VITE_SITE_URL = (process.env.VITE_SITE_URL || (prod ? `https://${prod}` : 'https://roadmap27.vercel.app')).replace(/\/$/, '')

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
})
