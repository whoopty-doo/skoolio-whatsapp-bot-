import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const legal = defineCollection({
 loader: glob({
  pattern: '**/*.md',
  base: './src/content/legal',
  generateId: ({ data }) => `${data.locale}/${data.slug}`,
 }),
 schema: z.object({
  title: z.string(),
  locale: z.enum(['en', 'af']),
  slug: z.enum(['privacy', 'terms', 'account-deletion']),
  status: z.literal('pending-review'),
 }),
});
export const collections = { legal };
