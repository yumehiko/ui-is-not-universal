import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const locale = z.enum(['ja', 'en']);
const patternStatus = z.enum(['proposal', 'draft', 'published', 'deprecated']);

const patterns = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/patterns' }),
  schema: z.object({
    sourceLocale: locale,
    status: patternStatus,
    categories: z.array(z.string()).min(1),
    causes: z.array(z.string()).default([]),
    affectedLanguages: z.array(z.string()).default([]),
    affectedScripts: z.array(z.string()).default([]),
    platforms: z.array(z.string()).default([]),
    demoIds: z.array(z.string()).default([]),
    reviews: z
      .array(
        z.object({
          kind: z.enum(['ux', 'technical', 'locale', 'accessibility']),
          reviewer: z.string(),
          relationship: z.enum(['author', 'independent']),
          scope: z.string(),
          status: z.enum(['pending', 'reviewed']),
        }),
      )
      .default([]),
    updatedAt: z.coerce.date(),
  }),
});

const translations = defineCollection({
  loader: glob({
    pattern: '**/*.(md|mdx)',
    base: './src/content/translations',
  }),
  schema: z.object({
    patternId: z.string(),
    locale,
    title: z.string(),
    summary: z.string(),
    symptomAliases: z.array(z.string()).default([]),
    intro: z.object({
      whyThisPage: z.string(),
      problem: z.string(),
      cause: z.string(),
      recommendedOutcome: z.string(),
    }),
    updatedAt: z.coerce.date(),
  }),
});

export const collections = { patterns, translations };
