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
  titleAf: z.string(),
  locale: z.enum(['en', 'af']),
  slug: z.enum(['privacy', 'terms', 'account-deletion', 'refunds', 'cancellation', 'centre-parent-student']),
  status: z.literal('published-source'),
  aliases: z.array(z.string().regex(/^[a-z0-9-]+$/)).default([]),
  sourceUrl: z.url(),
  sourceModified: z.string(),
  sourceTextSha256: z.string().regex(/^[a-f0-9]{64}$/),
  sourceSection: z.string().optional(),
 }),
});
export const collections = { legal };
