/**
 * The `projects` collection is rendered only by /v1, the archived previous
 * homepage. Nothing in the current design reads it.
 */
import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        year: z.union([z.number(), z.string()]),
        category: z.string(),
        summary: z.string(),
        tags: z.array(z.string()).optional(),
        links: z.object({
            paper: z.string().optional(),
            code: z.string().optional(),
            demo: z.string().optional(),
            slides: z.string().optional(),
        }).optional(),
        featured: z.boolean().default(false),
    }),
});

export const collections = { projects };
