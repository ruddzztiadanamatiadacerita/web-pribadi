import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['Pembelajaran', 'Tips & Trik', 'Sosial & Agama']).default('Pembelajaran'),
    tags: z.array(z.string()).default([]),
    coverImage: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    year: z.string(),
    role: z.string().default('Pendidik & Pengembang'),
    tags: z.array(z.string()).default([]),
    link: z.string().optional(),
    featured: z.boolean().default(true),
  }),
});

const settings = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/settings' }),
  schema: z.object({
    siteName: z.string(),
    brandInitial: z.string(),
    heroBadge: z.string(),
    heroGreeting: z.string(),
    heroName: z.string(),
    heroBio: z.string(),
    pillars: z.array(
      z.object({
        title: z.string(),
        desc: z.string(),
        color: z.enum(['emerald', 'amber', 'sky']).default('emerald'),
      })
    ),
    aboutTitle: z.string(),
    aboutSubtitle: z.string(),
    aboutIntro: z.string(),
    aboutMission: z.string(),
    social: z.object({
      email: z.string().optional().default(''),
      github: z.string().optional().default(''),
      instagram: z.string().optional().default(''),
      youtube: z.string().optional().default(''),
    }),
    footerText: z.string(),
  }),
});

export const collections = { posts, projects, settings };
