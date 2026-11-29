import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/portfolio' }),
  schema: z.object({
    title: z.string(),
    org: z.string(),
    summary: z.string(),
    /** Position in the portfolio listing. */
    order: z.number(),
    /** Path under /public. Falls back to a placeholder block. */
    cover: z.string().optional(),
  }),
});

export const collections = { portfolio };
