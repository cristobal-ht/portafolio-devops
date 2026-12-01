// @ts-check
import { defineConfig } from 'astro/config'

// Sitio estático para Cloudflare Pages. format: 'file' genera /ruta.html, que Pages sirve en /ruta
// sin barra final: así se conservan las URLs exactas del bot de WhatsApp.
export default defineConfig({
  site: 'https://cristobalht.cl',
  trailingSlash: 'never',
  build: { format: 'file' },
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
})
