import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    reviews: defineCollection({
      label: 'Google review excerpts',
      titleField: 'reviewer',
      schema: z.object({
        status: z.enum(['draft', 'published']).default('published'),
        reviewer: z.string().min(1),
        profileInitials: z.string().min(1),
        metadata: fields.textarea(),
        dateLabel: z.string().min(1),
        order: z.number().int(),
        likes: z.number().int().nonnegative().optional(),
        media: z.string().optional(),
      }),
    }),
  },
})
