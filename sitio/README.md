# cristobalht.cl (versión 2)

Sitio estático en Astro, pensado para Cloudflare Pages. El sitio Flask original sigue en la raíz del repositorio, sin cambios.

## Comandos

```bash
cd sitio
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Cloudflare Pages

- Directorio raíz: `sitio`
- Comando de build: `npm run build`
- Directorio de salida: `dist`
- Node 22

`build.format: 'file'` genera `/ruta.html`, que Pages sirve en `/ruta` sin barra final. Así se conservan las URLs del bot de WhatsApp (`/politica-de-privacidad-bot-whatsapp`, `/terminos-bot-whatsapp`). Las rutas viejas de Flask se redirigen en `public/_redirects`.

## Contenido

- **Blog:** lee `../content/posts/*.md`, la misma carpeta y el mismo front matter que usaba Flask, para que el flujo de n8n que crea borradores siga funcionando. Solo se publican las entradas con `status: published`.
- **Proyectos:** `src/data/trabajo.ts` y una página por proyecto en `src/pages/trabajo/`.
- **Versión anterior:** `public/v1*` es una copia estática del sitio Flask, con un aviso arriba y `noindex`.
- **CV:** `src/pages/cv.astro` y el PDF en `public/cv/`.
