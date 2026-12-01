import { getCollection } from 'astro:content'
import type { APIContext } from 'astro'

const fijas = ['/', '/trabajo', '/trabajo/la-patroncita', '/trabajo/crm-neo-pudu', '/trabajo/neo-pudu', '/trabajo/ops-logistica', '/como-construyo', '/blog', '/cv']

export async function GET({ site }: APIContext) {
  const posts = await getCollection('blog', (p) => p.data.status === 'published')
  const urls = [...fijas, ...posts.map((p) => `/blog/${p.id}`)].map((u) => `<url><loc>${new URL(u, site).href}</loc></url>`)
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
