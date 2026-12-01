---
title: "Programar con dos motores de IA sin perder el control"
slug: "sistema-bi-motor"
date: "2026-12-01"
summary: "Cómo uso un modelo abierto para las tareas seguras y Claude para el resto, con un guardia anti borrado y siete compuertas antes de cada revisión."
tags: IA, Claude Code, Ollama, Automatización
status: published
---

Los agentes de código son rápidos, pero se equivocan con mucha seguridad. Después de varios meses construyendo [La Patroncita](/trabajo/la-patroncita) y el [CRM de Neo Pudú](/trabajo/crm-neo-pudu) con agentes, armé un sistema para delegarles trabajo sin tener que vigilar cada paso. Lo llamo el sistema bi motor.

## La idea

Cada tarea se escribe como un prompt numerado en mi bóveda de Obsidian. Un script la toma y la ejecuta con uno de dos motores:

- **Motor A:** Claude Code con Claude (Sonnet).
- **Motor B:** el mismo Claude Code, pero apuntando a un modelo abierto servido por Ollama.

El motor B es más barato, así que hace las tareas simples. Pero solo recibe tareas que no borran, mueven ni renombran archivos, ni tocan CI, Docker o variables de entorno. Si el prompt menciona alguna de esas cosas, va directo al motor A.

## Cuando algo falla

Si el motor B no logra la tarea, reintenta una vez con el error. Si vuelve a fallar, la tarea pasa al motor A junto con el error, que ya sabe qué no funcionó.

## Defensas que no dependen del modelo

Pedirle a un modelo "no borres nada" no es una defensa. Por eso el sistema tiene:

- Un **guardia** que toma una instantánea antes de cada intento y restaura si encuentra archivos borrados.
- **Hooks** de Claude Code que bloquean el acceso a `.env`, borrar o mover archivos y tocar la configuración del propio sistema.
- **Siete compuertas** que el cambio debe pasar: lint, tipos, reglas del proyecto, pruebas de hooks, pruebas unitarias, pruebas end-to-end de la zona tocada y build.

## Lo que gané

Delego lo repetitivo a un modelo barato, uso el modelo caro para lo difícil y reviso cambios que ya pasaron todas las pruebas. Al final de cada tarea queda un paquete con el diff y el resultado de cada compuerta, y una línea en la bitácora del día.

El detalle completo, con el diagrama, está en [Cómo construyo](/como-construyo).
