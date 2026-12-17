import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { CollectionFile } from './collections.ts';
import type { Entry } from './dictionary.ts';
import { COLLECTION_SIZE, FIELDS, TRACKS, type Collection } from './schema.ts';

const SITE_URL = 'https://vibe-words.com';

// `dist` unset means a release build: each skill's references/ is written into the skill folder itself and committed,
// so `npx skills add eliophan/vibe-words` installs skills that already carry the dictionary.
export type BuildPaths = { root: string; dictionary: string; collections: string; skills: string; dist?: string; fallback?: string };

const CONTENT_LICENSE = 'Dictionary text: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), from https://github.com/eliophan/vibe-words';

// Every skill ships index.md. vibe-word also ships the full dictionary, and the skills that teach in path order ship
// learning-paths.md. The others read full entries from ../vibe-word/references/dictionary/ when installed alongside it.
const FULL_DICTIONARY = new Set(['vibe-word']);
const LEARNING_PATHS = new Set(['vibe-word', 'vibe-learn']);

const trackOrder = (c: Collection) => (c.path ? TRACKS.indexOf(c.path.track) : TRACKS.length);

export function sortEntries(entries: Entry[]): Entry[] {
  return [...entries].sort((a, b) => a.file.localeCompare(b.file));
}

// Only collections on a learning path ship, in path order, with the terms that exist.
export function selectCollections(collections: CollectionFile[], entries: Entry[]): Collection[] {
  const shipped = new Set(entries.map((e) => e.concept.slug));
  return collections
    .map((c) => c.collection)
    .filter((c) => c.path !== undefined)
    .map((c) => ({ ...c, terms: c.terms.filter((slug) => shipped.has(slug)) }))
    .filter((c) => c.terms.length >= COLLECTION_SIZE.min)
    .sort((a, b) => trackOrder(a) - trackOrder(b) || (a.path?.step ?? 0) - (b.path?.step ?? 0));
}

const label = (c: Entry['concept']) => (c.sense ? `${c.term} (${c.sense})` : c.term);

// The index is searched, not read: one short line per concept, so a grep for a term, alias, or vague phrase returns its file.
export function renderIndex(entries: Entry[]): string {
  const lines = [
    '# vibe-words index',
    '',
    `${entries.length} concepts, one line each: term, aliases, vague phrases (said), short definition, file.`,
    CONTENT_LICENSE,
    'Search this file for English terms, aliases, or vague phrases (for example with grep, case-insensitive). Reading it whole wastes context.',
    'Full entries live in references/dictionary/ (inside vibe-word) or ../vibe-word/references/dictionary/ from sibling skills.',
    'When several lines share a term, they are different meanings. Pick by context, or ask the user which one they mean.',
    '',
  ];
  for (const { file, concept: c } of entries) {
    const aka = c.aliases.length ? ` | aka: ${c.aliases.join('; ')}` : '';
    const said = c.vague_phrases.length ? ` | said: ${c.vague_phrases.join('; ')}` : '';
    lines.push(`- **${label(c)}**${aka}${said} | ${c.short_definition} → dictionary/${file}`);
  }
  return `${lines.join('\n')}\n`;
}

export function renderPaths(collections: Collection[]): string {
  const lines = [
    '# vibe-words learning paths',
    '',
    'Everyone takes the core track, then the track for what they build. Each line is one set, in the order to learn it. Suggest the next term from the same set.',
    '',
  ];
  for (const c of collections) lines.push(`- **${c.title}** (track ${c.path?.track}, step ${c.path?.step}, ${c.level}): ${c.terms.join(' → ')}. ${c.summary}`);
  return `${lines.join('\n')}\n`;
}

export function renderLlmsTxt(entries: Entry[], collections: Collection[]): string {
  const lines = [
    '# vibe-words',
    '',
    '> An open dictionary of the precise English words people need when working with AI. Each entry explains the term plainly, why it exists, where the name comes from, and how naming it changes what an AI does.',
    '',
    `Full dictionary in one file: ${SITE_URL}/llms-full.txt`,
  ];
  for (const field of FIELDS) {
    const list = entries.filter((e) => e.concept.fields.includes(field));
    if (!list.length) continue;
    lines.push('', `## ${field}`, '');
    for (const { concept: c } of list) lines.push(`- [${label(c)}](${SITE_URL}/vocabulary/all/${c.slug}): ${c.short_definition}`);
  }
  if (collections.length) {
    lines.push('', '## Collections', '');
    for (const c of collections) lines.push(`- [${c.title}](${SITE_URL}/collections/${c.slug}) (track ${c.path?.track}): ${c.summary}`);
  }
  return `${lines.join('\n')}\n`;
}

export function checkSkills(skillsDir: string): string[] {
  const problems: string[] = [];
  for (const d of readdirSync(skillsDir, { withFileTypes: true })) {
    if (!d.isDirectory() || d.name.startsWith('_')) continue;
    const file = `skills/${d.name}/SKILL.md`;
    let text: string;
    try {
      text = readFileSync(join(skillsDir, d.name, 'SKILL.md'), 'utf8');
    } catch {
      problems.push(`${file}: missing`);
      continue;
    }
    const front = /^---\n([\s\S]*?)\n---/.exec(text)?.[1] ?? '';
    const name = /^name: (.+)$/m.exec(front)?.[1]?.trim();
    const description = /^description: (.+)$/m.exec(front)?.[1]?.trim() ?? '';
    if (name !== d.name) problems.push(`${file}: name "${name}" must equal the folder "${d.name}"`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.name) || d.name.length > 64) problems.push(`${file}: folder name must be lowercase kebab-case, at most 64 characters`);
    if (!description || description.length > 1024) problems.push(`${file}: description must be 1 to 1024 characters`);
  }
  return problems;
}

const skillNames = (skillsDir: string) =>
  readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name).sort();

export function build(paths: BuildPaths, entries: Entry[], collectionFiles: CollectionFile[]) {
  const selected = sortEntries(entries);
  const collections = selectCollections(collectionFiles, selected);
  const index = renderIndex(selected);
  const learningPaths = renderPaths(collections);

  if (paths.dist) rmSync(paths.dist, { recursive: true, force: true });
  const names = skillNames(paths.skills);
  for (const name of names) {
    const out = paths.dist ? join(paths.dist, 'skills', name) : join(paths.skills, name);
    if (paths.dist) cpSync(join(paths.skills, name), out, { recursive: true });
    const refs = join(out, 'references');
    rmSync(refs, { recursive: true, force: true });
    mkdirSync(refs, { recursive: true });
    writeFileSync(join(refs, 'index.md'), index);
    if (LEARNING_PATHS.has(name)) writeFileSync(join(refs, 'learning-paths.md'), learningPaths);
    if (!FULL_DICTIONARY.has(name)) continue;
    mkdirSync(join(refs, 'dictionary'));
    for (const { file } of selected) cpSync(join(paths.dictionary, file), join(refs, 'dictionary', file));
  }

  if (paths.fallback) {
    mkdirSync(paths.fallback, { recursive: true });
    writeFileSync(join(paths.fallback, 'llms.txt'), renderLlmsTxt(selected, collections));
    writeFileSync(join(paths.fallback, 'llms-full.txt'), renderLlmsFull(paths.dictionary, selected));
  }

  return { skills: names, entries: selected.length, collections: collections.length };
}

export function renderLlmsFull(dictionaryDir: string, entries: Entry[]): string {
  const full = entries.map(({ file }) => `<!-- dictionary/${file} -->\n${readFileSync(join(dictionaryDir, file), 'utf8').trim()}\n`);
  return `# vibe-words, full dictionary\n\n${CONTENT_LICENSE}\n\n${full.join('\n')}`;
}

// The committed references/ in each skill must match what a release build would write now.
export function checkBundle(paths: BuildPaths, entries: Entry[], collectionFiles: CollectionFile[]): string[] {
  const selected = sortEntries(entries);
  const index = renderIndex(selected);
  const learningPaths = renderPaths(selectCollections(collectionFiles, selected));
  const wanted = new Map(selected.map(({ file }) => [file, readFileSync(join(paths.dictionary, file), 'utf8')]));
  const read = (file: string) => (existsSync(file) ? readFileSync(file, 'utf8') : undefined);
  const problems: string[] = [];
  for (const name of skillNames(paths.skills)) {
    const refs = join(paths.skills, name, 'references');
    const stale = () => problems.push(`skills/${name}/references: out of date. Run npm run build and commit the result.`);
    const shipped = existsSync(join(refs, 'dictionary')) ? readdirSync(join(refs, 'dictionary')) : [];
    const shippedPaths = read(join(refs, 'learning-paths.md'));
    if (read(join(refs, 'index.md')) !== index) stale();
    else if (LEARNING_PATHS.has(name) ? shippedPaths !== learningPaths : shippedPaths !== undefined) stale();
    else if (!FULL_DICTIONARY.has(name)) { if (shipped.length) stale(); }
    else if (shipped.length !== wanted.size || shipped.some((file) => wanted.get(file) !== readFileSync(join(refs, 'dictionary', file), 'utf8'))) stale();
  }
  return problems;
}
