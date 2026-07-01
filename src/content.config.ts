import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const events = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    time: z.string(),
    venue: z.string(),
    price: z.string(),
    description: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    type: z.string(),
    links: z
      .array(
        z.object({
          label: z.string(),
          href: z.string().url(),
        }),
      )
      .default([]),
    contacts: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        }),
      )
      .default([]),
    isOnline: z.boolean().default(false),
    isFree: z.boolean().default(false),
  }),
});

export const collections = { events };
