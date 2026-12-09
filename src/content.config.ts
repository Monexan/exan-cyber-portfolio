import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    category: z.enum([
      'cyberops',
      'workforce-simulation',
      'xp-cyber-range',
      'ncl',
      'independent',
    ]),
    description: z.string(),
    tools: z.array(z.string()).min(1),
    actions: z.array(z.string()).min(1),
    outcomes: z.string(),
    images: z
      .array(
        z.object({
          file: z.string(), // filename inside public/images/projects/
          alt: z.string(),
          caption: z.string().optional(),
        }),
      )
      .default([]),
    order: z.number().default(0),
  }),
});

const courses = defineCollection({
  loader: glob({ base: './src/content/courses', pattern: '**/*.md' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    status: z.enum(['Completed', 'In Progress']),
    learned: z.string(), // what you learned + real-world application
    order: z.number().default(0),
  }),
});

const certifications = defineCollection({
  loader: glob({ base: './src/content/certifications', pattern: '**/*.md' }),
  schema: z.object({
    name: z.string(),
    status: z.enum(['earned', 'completed-training', 'in-progress', 'planned']),
    issuer: z.string().optional(),
    date: z.string().optional(),
    why: z.string().optional(), // why the target cert fits your career goals
    order: z.number().default(0),
  }),
});

export const collections = { projects, courses, certifications };