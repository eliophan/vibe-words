import { z } from 'zod';

export const FIELDS = [
  'vibe-coding',
  'ai-agents',
  'frontend-ui',
  'backend-database',
  'testing-debugging',
  'deploy-ops',
  'security',
  'ai-image-video',
  'ai-writing-marketing',
  'ai-data-analysis',
  'game-design',
  'dev-slang',
] as const;

export const LEVELS = ['beginner', 'intermediate', 'advanced'] as const;

export const STATUSES = ['draft', 'reviewed', 'verified'] as const;

// A term is only useful when a learner can follow it and knows why it exists,
// so these body sections are part of the schema, not a style suggestion.
export const SECTIONS = {
  'Explanation': { required: true, purpose: 'Plain-language meaning with an everyday analogy.' },
  'Why it exists': { required: true, purpose: 'The root problem that made people need this idea.' },
  'Where the name comes from': { required: true, purpose: 'Origin of the word itself.' },
  'Example': { required: false, purpose: 'Short code or concrete scenario.' },
  'When prompting AI': { required: true, purpose: 'How naming the term changes what an AI does.' },
} as const;

export type SectionName = keyof typeof SECTIONS;

const Slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'slug must be kebab-case');

const OneLine = z.string().trim().min(1).refine((s) => !s.includes('\n'), 'must be one line');

export const Concept = z.strictObject({
  term: OneLine,
  slug: Slug,
  sense: OneLine.optional(),
  aliases: z.array(OneLine).default([]),
  avoid: z.array(OneLine).default([]),
  fields: z.array(z.enum(FIELDS)).min(1, 'list at least one field').max(4, 'list at most 4 fields: only those where readers meet this idea most, most common first'),
  topics: z.array(Slug).min(1, 'list at least one topic'),
  broader: Slug.optional(),
  level: z.enum(LEVELS),
  short_definition: OneLine,
  example_prompt: OneLine,
  vague_phrases: z.array(OneLine).default([]),
  ai_mistake: OneLine,
  related: z.array(Slug).default([]),
  confused_with: z.array(z.strictObject({ slug: Slug, difference: OneLine })).default([]),
  english_example: OneLine.optional(),
  ipa: z.strictObject({ value: OneLine, verified: z.boolean() }).optional(),
  sources: z
    .array(z.strictObject({ title: OneLine, url: z.url(), supports: OneLine.optional() }))
    .min(1, 'at least one real source is required'),
  status: z.enum(STATUSES),
  updated: z.iso.date(),
});

export type Concept = z.infer<typeof Concept>;

export const COLLECTION_SIZE = { min: 2, max: 12 } as const;

// Learning-path tracks: everyone takes core, then the track for what they build. A track holds only the words a vibe coder needs to prompt an AI in that field.
export const TRACKS = ['core', 'web', 'backend', 'app', 'game', 'ai-image-video', 'ai-writing-marketing', 'ai-data-analysis'] as const;
export type Track = (typeof TRACKS)[number];

export const Collection = z.strictObject({
  title: OneLine,
  slug: Slug,
  summary: OneLine,
  level: z.enum(LEVELS),
  terms: z.array(Slug).min(COLLECTION_SIZE.min).max(COLLECTION_SIZE.max),
  // Place on the vibe-coder learning path. Only collections with a path, and their terms, ship to learners.
  path: z.strictObject({ track: z.enum(TRACKS), step: z.number().int().positive() }).optional(),
  status: z.enum(STATUSES),
  updated: z.iso.date(),
});

export type Collection = z.infer<typeof Collection>;
export type Field = (typeof FIELDS)[number];
export type Status = (typeof STATUSES)[number];

export const STATUS_RANK: Record<Status, number> = { draft: 0, reviewed: 1, verified: 2 };

export const MAX_DEFINITION_WORDS = 25;
