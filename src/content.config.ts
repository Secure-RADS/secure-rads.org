import { defineCollection, z } from "astro:content";
import { file } from "astro/loaders";

const publications = defineCollection({
  loader: file("src/data/publications.yaml"),
  schema: z.object({
    year: z.number().int(),
    venue: z.string(),
    pages: z.string().optional(),
    status: z.string().optional(),
    title: z.string(),
    authors: z.string(),
    abstract: z.string(),
    doi: z.string().optional(),
    linkLabel: z.string().optional(),
    repository: z.string().url().optional(),
  }),
});

export const collections = { publications };
