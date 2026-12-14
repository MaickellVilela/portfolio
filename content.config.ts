import { defineCollection, defineContentConfig, z } from '@nuxt/content'

// Articles live in content/thinking/*.md.
// A file with `draft: true` is shown in `npm run dev` only and never built.
export default defineContentConfig({
  collections: {
    thinking: defineCollection({
      type: 'page',
      source: 'thinking/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.string(),
        draft: z.boolean().default(false),
        topics: z.array(z.string()).default([]),
      }),
    }),
  },
})
