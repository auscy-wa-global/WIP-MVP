import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per page.
// Frontmatter mirrors the keyword map's columns; the build fails if a row is malformed.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    id: z.string().regex(/^(AC|CH|SB|AI|IG)-\d{2}$/),
    site: z.enum(['auscy', 'cyberhelp', 'aussiecyberhelp', 'aussieaiguys', 'aussieitguy']),
    url: z.string().startsWith('/'),
    role: z.enum(['Pillar', 'Support', 'Article', 'Brand', 'Utility']),
    primary: z.string(),
    secondary: z.array(z.string()).default([]),
    intent: z.enum(['Know', 'Do', 'Buy', 'Urgent']),
    linksUpTo: z.array(z.string()).default([]),
    status: z.enum(['Not started', 'Drafted', 'Final', 'Live']),
    title: z.string(),
    meta: z.string(),
    h1: z.string(),
    subhead: z.string().optional(),
    navLabel: z.string(),
    cta: z.object({ label: z.string(), href: z.string(), note: z.string().optional() }).optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    buildNotes: z.array(z.string()).default([]),
    draftedBy: z.string().optional(),
  }),
});

export const collections = { pages };
