import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { slug } from 'github-slugger';

const posts = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string().optional(),
        date: z.coerce.date(),
        authors: z.array(reference('authors')).min(1),
        tags: z.array(z.string()).default([]),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        heroes: z.array(z.object({ image: image(), alt: z.string() })).default([]),
        zine: z.number().int().optional(),
        demo: z
          .object({
            entry: z.string().default('demo/index.html'),
            height: z.number().default(480),
          })
          .optional(),
        video: z
          .object({
            src: z.string(),
            loop: z.boolean().default(false),
          })
          .optional(),
        draft: z.boolean().default(false),
      })
      .transform((d) => ({ ...d, year: d.date.getUTCFullYear() })),
});

const versions = defineCollection({
  loader: glob({
    pattern: '**/index.*.md',
    base: './src/content/posts',
    generateId: ({ entry }) =>
      entry
        .replace(/index\.(.+)\.md$/, '$1')
        .split('/')
        .map((part) => slug(part))
        .join('/'),
  }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string().optional(),
      description: z.string().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

const zines = defineCollection({
  loader: glob({ pattern: '*.{yaml,yml}', base: './src/content/zines' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().optional(),
      cover: image().optional(),
      editors: z.array(reference('authors')).default([]),
      coverSeed: z.string().optional(),
      articles: z.array(z.string()).default([]),
    }),
});

const authors = defineCollection({
  loader: glob({ pattern: '*.{yaml,yml}', base: './src/content/authors' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      github: z.string().optional(),
      avatar: image().optional(),
      bio: z.string().optional(),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    }),
});

export const collections = { posts, versions, zines, authors };
