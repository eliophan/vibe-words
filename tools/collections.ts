import { readFileSync } from 'node:fs';
import { basename, relative, sep } from 'node:path';
import { markdownFiles, parseFrontmatter, type Entry, type Problem } from './dictionary.ts';
import { Collection } from './schema.ts';

export type CollectionFile = { file: string; collection: Collection; intro: string };

export function loadCollections(root: string): { collections: CollectionFile[]; problems: Problem[] } {
  const collections: CollectionFile[] = [];
  const problems: Problem[] = [];
  for (const path of markdownFiles(root)) {
    const file = relative(root, path).split(sep).join('/');
    const parsed = parseCollection(file, readFileSync(path, 'utf8'));
    if ('collection' in parsed) collections.push(parsed);
    else problems.push(...parsed.problems);
  }
  return { collections, problems };
}

export function parseCollection(file: string, text: string): CollectionFile | { problems: Problem[] } {
  const parsed = parseFrontmatter(file, text, Collection);
  if ('problems' in parsed) return parsed;
  return { file, collection: parsed.data, intro: parsed.body.trim() };
}

export function checkCollections(collections: CollectionFile[], entries: Entry[]): Problem[] {
  const slugs = new Set(entries.map((e) => e.concept.slug));
  const problems: Problem[] = [];
  const steps = new Map<string, string>();
  for (const { file, collection: c, intro } of collections) {
    const report = (message: string) => problems.push({ file, message });
    if (file.includes('/')) report('collections are flat; move this file to collections/');
    if (c.slug !== basename(file, '.md')) report(`slug "${c.slug}" must equal the filename "${basename(file, '.md')}"`);
    if (!intro) report('add a short intro below the frontmatter saying why these terms belong together and in this order');
    if (new Set(c.terms).size !== c.terms.length) report('terms lists the same entry twice');
    for (const slug of c.terms) if (!slugs.has(slug)) report(`terms points to missing entry "${slug}"`);
    if (c.path) {
      const key = `${c.path.track} step ${c.path.step}`;
      const other = steps.get(key);
      if (other) report(`${key} is already used by "${other}"; each step in a track needs its own number`);
      else steps.set(key, c.slug);
    }
  }
  return problems;
}

export function membership(collections: CollectionFile[]): Map<string, string[]> {
  const bySlug = new Map<string, string[]>();
  for (const { collection } of collections) {
    for (const slug of collection.terms) bySlug.set(slug, [...(bySlug.get(slug) ?? []), collection.slug]);
  }
  return bySlug;
}
