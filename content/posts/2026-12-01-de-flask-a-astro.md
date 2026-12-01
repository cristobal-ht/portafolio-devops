---
title: "De Flask en Python a Astro: la nueva versión de este sitio"
slug: "de-flask-a-astro"
date: "2026-12-01"
summary: "Este sitio nació en Flask, pasó por Kubernetes y Render, y ahora es un sitio estático en Astro. La versión anterior queda archivada tal cual."
image: "/static/img/v2/v1-home.webp"
imageAlt: "Portada de la versión anterior del sitio, en Flask, con fondo oscuro y el título Cloud & DevOps Engineer"
tags: Astro, Flask, Kubernetes, Cloudflare
status: published
---

Este sitio cambió por completo, pero no borré nada. La versión anterior sigue disponible en [/v1](/v1), tal como estaba, y su código completo sigue en el [repositorio](https://github.com/cristobal-ht/portafolio-devops) con todo su historial.

![Portada de la versión anterior: fondo oscuro, mi nombre en letras grandes y el título Cloud & DevOps Engineer](/static/img/v2/v1-home.webp)

## La versión 1: aprender infraestructura

En marzo de 2026 armé mi primera página con **Python y Flask**. El objetivo no era el sitio en sí, sino aprender todo el camino que recorre una aplicación hasta llegar a internet:

- La app en Flask, con plantillas Jinja2 y un blog que lee archivos Markdown.
- Una imagen de Docker.
- Un clúster de **Google Kubernetes Engine**, con Ingress, certificado administrado y DNS en Cloud DNS.
- Un pipeline de **GitHub Actions** que construía la imagen y la desplegaba en cada push.

En abril instalé **n8n** en el mismo clúster con Helm, para automatizar el blog. Logré que un flujo de n8n escribiera un borrador en Markdown directamente en GitHub, en una rama `staging`. Ese flujo sigue sirviendo: el blog nuevo lee la misma carpeta.

![Página de proyectos de la versión anterior, con el diagrama de arquitectura del despliegue en Kubernetes](/static/img/v2/v1-proyectos.webp)

Cuando terminó el crédito gratuito de Google Cloud, moví la app a **Render** para no pagar un clúster por un sitio personal.

## Por qué cambiar

El sitio contaba una historia que ya no es la mía. Se presentaba como "Cloud & DevOps Engineer junior", y desde entonces mi trabajo pasó a ser otro: construir productos con modelos de lenguaje. Hoy tengo un sistema en producción en una cocinería de Chiloé, un CRM con bot de WhatsApp y una agencia de automatización. Nada de eso aparecía.

También había deuda técnica que no tenía sentido mantener:

- Un servidor Python encendido para servir páginas que no cambian.
- Bootstrap e íconos cargados desde CDN, más 35 KB de CSS propio.
- Imágenes de hasta 3 MB.

## La versión 2: estática y rápida

La nueva versión está hecha en **Astro** y se publica como sitio estático en **Cloudflare Pages**. No hay servidor que mantener: cada página es HTML generado en el build, las imágenes se convierten a WebP en varios tamaños y el JavaScript se limita a lo poco que lo necesita.

Lo que mantuve a propósito:

- **El mismo dominio** y las URLs del bot de WhatsApp (privacidad y términos), porque Meta las tiene registradas.
- **La carpeta del blog** con el mismo formato de front matter, para que el flujo de n8n siga creando borradores sin cambios.
- **La versión anterior**, archivada como copia estática en `/v1`.

Para el diseño elegí un estilo sobrio a propósito: tipografía limpia, una columna de lectura y un solo color de acento. El protagonismo lo tienen los proyectos, con capturas reales y mapas de arquitectura, porque mis repositorios son privados y esta es la forma de mostrar el trabajo.

## Lo que aprendí en el camino

Kubernetes fue la herramienta correcta para aprender y la incorrecta para producción en un sitio personal. Hoy elijo la infraestructura más simple que resuelve el problema, y guardo la complejidad para donde aporta, como el [sistema de dos motores](/como-construyo) con el que construyo mis apps.
