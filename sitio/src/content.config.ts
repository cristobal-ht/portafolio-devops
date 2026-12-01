import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

// Las entradas viven en content/posts del repo (la misma carpeta que usaba Flask), para que el flujo
// de n8n que crea borradores vía GitHub siga funcionando sin cambios.
const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: '../content/posts', generateId: ({ data, entry }) => String(data.slug ?? entry.replace(/\.md$/, '')) }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    date: z.coerce.date(),
    summary: z.string().default(''),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    tags: z.union([z.string(), z.array(z.string())]).optional().transform((t) =>
      t === undefined ? [] : (Array.isArray(t) ? t : t.split(',')).map((s) => s.trim()).filter(Boolean)),
    status: z.string().default('published'),
  }),
})

export const collections = { blog }
