import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Blog posts — one Markdown/MDX file per post in src/content/blog/
const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      heroImage: image().optional(),
    }),
});

// Projects — one Markdown/MDX file per project in src/content/projects/
const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      startDate: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      status: z.enum(["ongoing", "completed", "paused"]).default("ongoing"),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      // Lower numbers come first; projects without one follow, newest first.
      order: z.number().default(Infinity),
      links: z
        .array(z.object({ label: z.string(), url: z.string().url() }))
        .default([]),
      heroImage: image().optional(),
    }),
});

// Publications — one Markdown/MDX file per entry in src/content/publications/
const publications = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/publications" }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string(),
    year: z.number().int(),
    month: z.number().int().min(1).max(12).optional(),
    type: z
      .enum([
        "paper",
        "preprint",
        "talk",
        "poster",
        "registration",
        "chapter",
        "workshop",
        "editorial",
      ])
      .default("paper"),
    // AI work is listed first in the home page selection.
    topic: z.enum(["ai", "clinical"]).default("clinical"),
    featured: z.boolean().default(false),
    doi: z.string().optional(),
    pdf: z.string().url().optional(),
    url: z.string().url().optional(),
    bibtex: z.string().optional(),
  }),
});

export const collections = { blog, projects, publications };
