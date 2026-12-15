import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { CollectionFile } from './collections.ts';
import type { Entry } from './dictionary.ts';
import { COLLECTION_SIZE, FIELDS, STATUS_RANK, TRACKS, type Collection, type Status } from './schema.ts';

const REPO_URL = 'https://github.com/eliophan/vibe-words/blob/main';

// `dist` unset means a release build: each skill's references/ is written into the skill folder itself and committed,
// so `npx skills add eliophan/vibe-words` installs skills that already carry the dictionary.
export type BuildPaths = { root: string; dictionary: string; collections: string; skills: string; dist?: string; fallback?: string };

// What a release ships: every entry a second reader has reviewed.
export const RELEASE_STATUS: Status = 'reviewed';

const CONTENT_LICENSE = 'Dictionary text: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), from https://github.com/eliophan/vibe-words';

// Skills that only search index.md and never open an entry. They ship without references/dictionary/.
const INDEX_ONLY = new Set(['vibe-coach']);

const trackOrder = (c: Collection) => (c.path ? TRACKS.indexOf(c.path.track) : TRACKS.length);

const onPath = (collections: CollectionFile[]) => collections.filter((c) => c.collection.path !== undefined);

// The skills bundle every entry that meets the review threshold, on a learning path or not.
export function selectEntries(entries: Entry[], minStatus: Status): Entry[] {
  return entries
    .filter((e) => STATUS_RANK[e.concept.status] >= STATUS_RANK[minStatus])
    .sort((a, b) => a.file.localeCompare(b.file));
}

export function selectCollections(collections: CollectionFile[], entries: Entry[], minStatus: Status): Collection[] {
  const shipped = new Set(entries.map((e) => e.concept.slug));
  return onPath(collections)
    .map((c) => c.collection)
    .filter((c) => STATUS_RANK[c.status] >= STATUS_RANK[minStatus])
    .map((c) => ({ ...c, terms: c.terms.filter((slug) => shipped.has(slug)) }))
    .filter((c) => c.terms.length >= COLLECTION_SIZE.min)
    .sort((a, b) => trackOrder(a) - trackOrder(b) || (a.path?.step ?? 0) - (b.path?.step ?? 0));
}

const label = (c: Entry['concept']) => (c.sense ? `${c.term} (${c.sense})` : c.term);

export function renderIndex(entries: Entry[], collections: Collection[], minStatus: Status): string {
  const lines = [
    '# vibe-words index',
    '',
    `${entries.length} concepts. One line each: term, fields, topics, aliases, vague phrases, short definition, file. Draft entries are marked draft.`,
    CONTENT_LICENSE,
    'Search this file first. Open a concept file only when you need its full entry.',
    'When several lines share a term, they are different meanings. Pick by context, or ask the user which one they mean.',
  ];
  if (minStatus === 'draft' && entries.some(({ concept }) => concept.status === 'draft')) {
    lines.push('', 'This build includes drafts. Identify the review status of each entry you use.');
  }
  lines.push('', '## Concepts', '');
  for (const { file, concept: c } of entries) {
    const parts = [
      `**${label(c)}**`,
      `fields: ${c.fields.join(', ')}`,
      `topics: ${c.topics.join(', ')}`,
      c.status === 'draft' ? 'draft' : '',
      c.aliases.length ? `aka: ${c.aliases.join('; ')}` : '',
      c.vague_phrases.length ? `vague: ${c.vague_phrases.map((v) => `"${v}"`).join('; ')}` : '',
      c.short_definition,
      `→ dictionary/${file}`,
    ];
    lines.push(`- ${parts.filter(Boolean).join(' | ')}`);
  }
  if (collections.length) {
    lines.push('', '## Collections', '', 'The learning path. Everyone takes the core track, then the track for what they build. Each line is one set, in the order to learn it. Suggest the next term from the same set.', '');
    for (const c of collections) lines.push(`- **${c.title}** (track ${c.path?.track}, step ${c.path?.step}, ${c.level}): ${c.terms.join(' → ')}. ${c.summary}`);
  }
  return `${lines.join('\n')}\n`;
}

export function renderLlmsTxt(entries: Entry[], collections: Collection[]): string {
  const lines = [
    '# vibe-words',
    '',
    '> An open dictionary of the precise English words people need when working with AI. Each entry explains the term plainly, why it exists, where the name comes from, and how naming it changes what an AI does.',
    '',
    'Full dictionary in one file: llms-full.txt',
  ];
  for (const field of FIELDS) {
    const list = entries.filter((e) => e.concept.fields.includes(field));
    if (!list.length) continue;
    lines.push('', `## ${field}`, '');
    for (const { file, concept: c } of list) lines.push(`- [${label(c)}](${REPO_URL}/dictionary/${file}): ${c.short_definition}`);
  }
  if (collections.length) {
    lines.push('', '## Collections', '');
    for (const c of collections) lines.push(`- [${c.title}](${REPO_URL}/collections/${c.slug}.md) (track ${c.path?.track}): ${c.summary}`);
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

export function build(paths: BuildPaths, entries: Entry[], collectionFiles: CollectionFile[], minStatus: Status) {
  const selected = selectEntries(entries, minStatus);
  const collections = selectCollections(collectionFiles, selected, minStatus);
  const index = renderIndex(selected, collections, minStatus);

  if (paths.dist) rmSync(paths.dist, { recursive: true, force: true });
  const names = skillNames(paths.skills);
  for (const name of names) {
    const out = paths.dist ? join(paths.dist, 'skills', name) : join(paths.skills, name);
    if (paths.dist) cpSync(join(paths.skills, name), out, { recursive: true });
    const refs = join(out, 'references');
    rmSync(refs, { recursive: true, force: true });
    mkdirSync(refs, { recursive: true });
    writeFileSync(join(refs, 'index.md'), index);
    if (INDEX_ONLY.has(name)) continue;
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
  const selected = selectEntries(entries, RELEASE_STATUS);
  const index = renderIndex(selected, selectCollections(collectionFiles, selected, RELEASE_STATUS), RELEASE_STATUS);
  const wanted = new Map(selected.map(({ file }) => [file, readFileSync(join(paths.dictionary, file), 'utf8')]));
  const problems: string[] = [];
  for (const name of skillNames(paths.skills)) {
    const refs = join(paths.skills, name, 'references');
    const stale = () => problems.push(`skills/${name}/references: out of date. Run npm run build and commit the result.`);
    if (!existsSync(join(refs, 'index.md')) || readFileSync(join(refs, 'index.md'), 'utf8') !== index) { stale(); continue; }
    const shipped = existsSync(join(refs, 'dictionary')) ? readdirSync(join(refs, 'dictionary')) : [];
    if (INDEX_ONLY.has(name)) { if (shipped.length) stale(); continue; }
    if (shipped.length !== wanted.size || shipped.some((file) => wanted.get(file) !== readFileSync(join(refs, 'dictionary', file), 'utf8'))) stale();
  }
  return problems;
}
