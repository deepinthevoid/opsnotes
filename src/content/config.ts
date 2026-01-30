import { defineCollection, z } from "astro:content";

const posts = defineCollection({
  schema: z.object({
    slug: z.string().optional(),
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { posts };
