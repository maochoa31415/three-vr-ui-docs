import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const docSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.enum(['guide', 'reference', 'advanced']).default('guide'),
  order: z.number().default(1),
  badge: z.string().optional(),
})

export default defineContentConfig({
  collections: {
    docs_en: defineCollection({
      type: 'page',
      source: {
        include: 'en/**/*.md',
        prefix: '/docs',
      },
      schema: docSchema,
    }),
    docs_es: defineCollection({
      type: 'page',
      source: {
        include: 'es/**/*.md',
        prefix: '/es/docs',
      },
      schema: docSchema,
    }),
    docs_pt: defineCollection({
      type: 'page',
      source: {
        include: 'pt/**/*.md',
        prefix: '/pt/docs',
      },
      schema: docSchema,
    }),
    docs_zh_cn: defineCollection({
      type: 'page',
      source: {
        include: 'zh-cn/**/*.md',
        prefix: '/zh-cn/docs',
      },
      schema: docSchema,
    }),
  },
})
