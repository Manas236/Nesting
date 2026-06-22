import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Residential projects. Astro 6 uses the Content Layer API: the glob loader
// reads each JSON file under src/content/projects/ and derives the entry id
// from the filename (e.g. prithvi.json -> "prithvi"). Image paths point at
// /public assets so swapping placeholders for real photography is a
// find-and-replace, not a refactor.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/projects" }),
  schema: z.object({
    name: z.string(),
    status: z.enum(["ongoing", "completed"]),
    tagline: z.string().optional(),
    location: z.string(),
    structure: z.string().optional(),
    storeys: z.string().optional(),
    flatsPerFloor: z.string().optional(),
    reraNo: z.string().optional(),
    soldOut: z.boolean().default(false),
    societyFormed: z.boolean().default(false),
    heroImage: z.string(), // e.g. /images/projects/prithvi/hero.svg
    gallery: z.array(z.string()).default([]),
    order: z.number().default(0),
  }),
});

export const collections = { projects };
