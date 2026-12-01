import type { ImageMetadata } from 'astro'
import caja from '../assets/trabajo/lp-Caja.webp'
import neopudu from '../assets/trabajo/neopudu.webp'
import ops from '../assets/trabajo/ops.webp'

export type Estado = 'live' | 'dev' | 'done'
export interface Proyecto {
  slug: string
  nombre: string
  resumen: string
  periodo: string
  estado: Estado
  estadoTexto: string
  href: string
  externo?: boolean
  imagen?: ImageMetadata
  imagenAlt?: string
}

// Fechas y estados tomados del CV y de los repositorios (diciembre de 2026). No agregar métricas sin fuente.
export const proyectos: Proyecto[] = [
  {
    slug: 'la-patroncita',
    nombre: 'La Patroncita',
    resumen: 'Sistema de gestión para una cocinería de Chiloé: caja, comandas, inventario por lote y carta QR en 8 idiomas.',
    periodo: '2026',
    estado: 'live',
    estadoTexto: 'En producción',
    href: '/trabajo/la-patroncita',
    imagen: caja,
    imagenAlt: 'Pantalla de caja de La Patroncita con el mapa de mesas y la cuenta de la mesa 7',
  },
  {
    slug: 'crm-neo-pudu',
    nombre: 'CRM Neo Pudú',
    resumen: 'CRM multiempresa para 8 rubros, con un bot de WhatsApp que responde con LLM y transcribe notas de voz.',
    periodo: '2026',
    estado: 'dev',
    estadoTexto: 'En desarrollo',
    href: '/trabajo/crm-neo-pudu',
  },
  {
    slug: 'neo-pudu',
    nombre: 'Neo Pudú',
    resumen: 'Mi agencia de automatización con IA: bots de WhatsApp, asistentes omnicanal y agentes de voz para pymes.',
    periodo: '2026',
    estado: 'live',
    estadoTexto: 'Activa',
    href: '/trabajo/neo-pudu',
    imagen: neopudu,
    imagenAlt: 'Portada de neopudu.cl con una conversación de WhatsApp que agenda una hora',
  },
  {
    slug: 'ops-logistica',
    nombre: 'OPS Logística',
    resumen: 'Sitio comercial B2B en Next.js 16 con formulario de cotización, y su migración a un servidor nuevo.',
    periodo: '2026',
    estado: 'done',
    estadoTexto: 'Entregado',
    href: '/trabajo/ops-logistica',
    imagen: ops,
    imagenAlt: 'Portada de opslogistica.cl con un camión en un puerto al atardecer',
  },
  {
    slug: 'vimec',
    nombre: 'Vimec',
    resumen: 'Sitio web diseñado y desarrollado con Claude Code y Claude Design.',
    periodo: '2026',
    estado: 'done',
    estadoTexto: 'Entregado',
    href: 'https://vimec.cl',
    externo: true,
  },
]
