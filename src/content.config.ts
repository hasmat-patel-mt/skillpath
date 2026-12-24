import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { sanityLessonsLoader } from './lib/sanity-loader';
import { shuffleOptions } from './lib/shuffle-options';

export const modules = [
  { id: 'foundations', title: 'Foundations', blurb: 'What Astro is and how a project fits together.' },
  { id: 'building', title: 'Building Pages', blurb: 'Components, layouts, routing and styling.' },
  { id: 'content', title: 'Content & Data', blurb: 'Markdown, collections and dynamic routes.' },
  { id: 'interactivity', title: 'Interactivity & Shipping', blurb: 'Islands, scripts, SSR and deployment.' },
  { id: 'cms', title: 'Headless CMS with Sanity', blurb: 'Model content in Sanity, query it with GROQ and build pages from it.' },
] as const;

const quiz = z
  .array(
    z.object({
      question: z.string(),
      options: z.array(z.string()).min(2),
      answer: z.number(),
      explain: z.string().optional(),
    })
    .transform(shuffleOptions),
  )
  .default([]);

const lessons = defineCollection({
  // Lessons come from Sanity. Set LESSONS_SOURCE=files to build from src/content/lessons instead.
  loader:
    import.meta.env.LESSONS_SOURCE === 'files'
      ? glob({ pattern: '**/*.md', base: './src/content/lessons' })
      : sanityLessonsLoader(),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    module: z.enum(['foundations', 'building', 'content', 'interactivity', 'cms']),
    order: z.number(),
    minutes: z.number().default(8),
    level: z.enum(['Beginner', 'Intermediate']).default('Beginner'),
    type: z.enum(['text', 'video', 'audio', 'pdf', 'embed', 'assignment']).default('text'),
    mediaUrl: z.url({ protocol: /^https$/ }).optional(),
    task: z.string().optional(),
    solution: z.string().optional(),
    quiz,
  }),
});

// Career courses (AI, software and forward deployed engineering). Markdown only, not in Sanity.
// The folder is the course and the file name is the address: see src/data/tracks.ts.
const trackLessons = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/tracks' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    /** Module name, for long courses. */
    section: z.string().optional(),
    minutes: z.number(),
    level: z.enum(['Beginner', 'Intermediate', 'Advanced']).default('Beginner'),
    task: z.string().optional(),
    solution: z.string().optional(),
    quiz,
  }),
});

export const collections = { lessons, trackLessons };
