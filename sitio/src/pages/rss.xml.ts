import { getCollection } from 'astro:content'
import type { APIContext } from 'astro'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export async function GET({ site }: APIContext) {
  const posts = (await getCollection('blog', (p) => p.data.status === 'published'))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
  const items = posts.map((p) => {
    const url = new URL(`/blog/${p.id}`, site).href
    return `<item><title>${esc(p.data.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${p.data.date.toUTCString()}</pubDate><description>${esc(p.data.summary)}</description></item>`
  })
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Blog de Cristóbal Hernández</title><link>${site}</link><description>IA aplicada, automatización y lo que construyo.</description><language>es-cl</language>${items.join('')}</channel></rss>`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
