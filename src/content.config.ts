import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

/**
 * Content collections.
 *
 * Prose-ish things that may grow (projects, publications, roles) live as one
 * markdown file each under src/content/<collection>/. Flat lists of one-liners
 * (achievements, tech stack, roadmap, kaggle) live as a single JSON array under
 * src/data/ — a file per item would be noise for those.
 *
 * `order` drives display order everywhere; lower comes first.
 */

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z
    .object({
      title: z.string(),
      /** Must match a key in PROJECT_FILTERS (src/config.ts) */
      cat: z.enum(['ai', 'graph', 'web', 'systems']),
      lang: z.string(),
      badge: z.string().optional(),
      /** One plain-English sentence a non-specialist can follow */
      summary: z.string(),
      /** The single number worth remembering */
      stat: z.object({ value: z.string(), label: z.string() }).optional(),
      metrics: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      /** Omit when there is no public repo */
      repo: z.string().url().optional(),
      /** Live deployment or demo video */
      demo: z.string().url().optional(),
      demoLabel: z.string().default('Live demo'),
      /** Large card at the top of the section */
      featured: z.boolean().default(false),
      /** Picture for the card and case study; see components/visuals */
      visual: z.enum(['ring', 'match', 'fields', 'gap', 'liveness', 'checker']).optional(),
      order: z.number(),

      /* Case study. Setting `problem` creates a page at /projects/<slug>/.
         These support **bold** inline markdown. */
      role: z.string().optional(),
      problem: z.string().optional(),
      approach: z.array(z.string()).default([]),
      results: z.array(z.string()).default([]),
      /** Honest caveat shown under the results */
      note: z.string().optional(),
    })
    .refine((p) => !p.problem || (p.approach.length > 0 && p.results.length > 0), {
      message: 'A project with `problem` also needs `approach` and `results`.',
    }),
});

const research = defineCollection({
  loader: glob({ base: './src/content/research', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    venue: z.string(),
    status: z.enum(['accepted', 'ongoing']),
    statusLabel: z.string(),
    /** Names in order; the one matching SITE.author is bolded automatically */
    authors: z.array(z.string()),
    affiliation: z.string().optional(),
    abstract: z.string(),
    tags: z.array(z.string()).default([]),
    link: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

const experience = defineCollection({
  loader: glob({ base: './src/content/experience', pattern: '**/*.md' }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    /** Colour variant: badge-research | badge-industry | badge-open */
    roleClass: z.enum(['badge-research', 'badge-industry', 'badge-open']),
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.string(),
    /** Which side of the timeline rail this card sits on */
    side: z.enum(['left', 'right']),
    /** Supports **bold** inline markdown */
    bullets: z.array(z.string()),
    tags: z.array(z.string()).default([]),
    order: z.number(),
  }),
});

const achievements = defineCollection({
  loader: file('./src/data/achievements.json'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    /** The figure to remember, shown large */
    stat: z.string(),
    /** Supports **bold** inline markdown */
    body: z.string(),
  }),
});

const techstack = defineCollection({
  loader: file('./src/data/techstack.json'),
  schema: z.object({
    id: z.string(),
    category: z.string(),
    /* Names only. Self-assessed proficiency bars were removed: they claim a
       precision that does not exist and no reader trusts them. */
    items: z.array(z.object({ name: z.string() })),
  }),
});


const kaggle = defineCollection({
  loader: file('./src/data/kaggle.json'),
  schema: z.object({
    id: z.string(),
    icon: z.string(),
    score: z.string(),
    title: z.string(),
    body: z.string(),
    link: z.string().url(),
  }),
});

export const collections = {
  projects,
  research,
  experience,
  achievements,
  techstack,
  kaggle,
};
