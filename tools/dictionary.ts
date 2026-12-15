import { readdirSync, readFileSync } from 'node:fs';
import { basename, join, relative, sep } from 'node:path';
import { parse as parseYaml } from 'yaml';
import type { z } from 'zod';
import { Concept, MAX_DEFINITION_WORDS, SECTIONS, type SectionName } from './schema.ts';

export type Entry = {
  file: string;
  concept: Concept;
  sections: Partial<Record<SectionName, string>>;
};

export type Problem = { file: string; message: string };

export type Dictionary = { entries: Entry[]; problems: Problem[] };

export function loadDictionary(root: string): Dictionary {
  const entries: Entry[] = [];
  const problems: Problem[] = [];
  for (const path of markdownFiles(root)) {
    const file = relative(root, path).split(sep).join('/');
    if (file.includes('/')) {
      problems.push({ file, message: `the dictionary is flat; move this to dictionary/${basename(file)} and list its fields in frontmatter` });
      continue;
    }
    const parsed = parseEntry(file, readFileSync(path, 'utf8'));
    if ('entry' in parsed) entries.push(parsed.entry);
    else problems.push(...parsed.problems);
  }
  return { entries, problems: [...problems, ...checkEntries(entries)] };
}

export function markdownFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((d) => d.isFile() && d.name.endsWith('.md'))
    .map((d) => join(d.parentPath, d.name))
    .sort();
}

export function parseFrontmatter<T>(
  file: string,
  text: string,
  schema: z.ZodType<T>,
): { data: T; body: string } | { problems: Problem[] } {
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text);
  if (!match) return { problems: [{ file, message: 'missing YAML frontmatter between --- lines' }] };
  const [, yaml = '', body = ''] = match;

  let raw: unknown;
  try {
    raw = parseYaml(yaml);
  } catch (error) {
    return { problems: [{ file, message: `frontmatter is not valid YAML: ${(error as Error).message}` }] };
  }

  const result = schema.safeParse(raw);
  if (!result.success) {
    return {
      problems: result.error.issues.map((issue) => ({
        file,
        message: `${issue.path.join('.') || '(frontmatter)'}: ${issue.message}`,
      })),
    };
  }
  return { data: result.data, body };
}

export function parseEntry(file: string, text: string): { entry: Entry } | { problems: Problem[] } {
  const parsed = parseFrontmatter(file, text, Concept);
  if ('problems' in parsed) return parsed;

  const { sections, unknown } = splitSections(parsed.body);
  const problems = unknown.map((name) => ({
    file,
    message: `unknown section "## ${name}" (allowed: ${Object.keys(SECTIONS).join(', ')})`,
  }));
  if (problems.length) return { problems };
  return { entry: { file, concept: parsed.data, sections } };
}

function splitSections(body: string) {
  const sections: Partial<Record<SectionName, string>> = {};
  const unknown: string[] = [];
  const parts = body.split(/^## +(.+)$/m);
  for (let i = 1; i < parts.length; i += 2) {
    const name = (parts[i] ?? '').trim();
    const content = (parts[i + 1] ?? '').trim();
    if (name in SECTIONS) sections[name as SectionName] = content;
    else unknown.push(name);
  }
  return { sections, unknown };
}

function words(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^\p{L}\p{N}+]+/u)
    .filter(Boolean)
    .map((w) => (w.length > 3 ? w.replace(/s$/, '') : w));
}

export function normalizeLabel(label: string): string {
  return words(label).join(' ');
}

function containsLabel(text: string, label: string): boolean {
  return ` ${words(text).join(' ')} `.includes(` ${normalizeLabel(label)} `);
}

// Prose in entry bodies must address the reader directly; notes about sources or research belong in frontmatter.
const AGENT_NOTES: RegExp[] = [
  /\bI (?:opened|checked|found|read|could not|couldn't|did not|didn't|searched|looked|verified|reviewed|consulted|inspected)\b/,
  /\b(?:(?:the |these |those |this |that |both |neither |either )?(?:cited|listed) (?:sources?|pages?|docs?|documentation|references?|articles?|guides?)|the cited|according to (?:the|these|those) sources?|none of the sources|no (?:listed|cited) source|sources? (?:used|cited|listed) here|sources? above)\b/i,
  /\b(?:the|these|those|both|neither) (?:two |available )?sources (?:do not|does not|did not|don't|doesn't|never|say|said|state|describe|note|document|discuss|mention|trace|date|record|explain|define|cover)\b/i,
  /\b(?:the|this|that) source (?:does not|did not|doesn't|never|says|said|states|describes|notes|discusses|mentions|traces|dates|records|explains|defines|covers|also spells?)\b/i,
];

const ORIGIN_NOTES: RegExp[] = [
  /\b(?:not documented|undocumented|not recorded|not traced|not given|not dated|not named|none is claimed|no (?:single |individual )?coiner|without (?:tracing|documenting|a history)|leaves? (?:the |its )?(?:phrase's |term's |name's )?history)\b/i,
  /\b(?:neither (?:page|source|doc|guide)|(?:the )?(?:[A-Z][\w.\-/]* )?(?:page|pages|doc|docs|documentation|guide|guides|article|articles|handbook|manual|source|sources) (?:does not|do not|did not|doesn't|don't) (?:say|state|mention|name|date|trace|document|record|explain|discuss|give|cover|pin|establish|confirm|attribute)|(?:documents?|describes?|discusses?) (?:the |its )?(?:feature|property|value|role|file|HTML interfaces?),? (?:but )?not (?:who|where|when|the origin|the history))\b/i,
];

export function checkEntries(entries: Entry[]): Problem[] {
  const problems: Problem[] = [];
  const bySlug = new Map(entries.map((e) => [e.concept.slug, e]));
  const report = (entry: Entry, message: string) => problems.push({ file: entry.file, message });

  const labelOwners = new Map<string, Entry[]>();
  for (const entry of entries) {
    for (const label of [entry.concept.term, ...entry.concept.aliases]) {
      const key = normalizeLabel(label);
      labelOwners.set(key, [...(labelOwners.get(key) ?? []), entry]);
    }
  }
  for (const [label, owners] of labelOwners) {
    const unique = [...new Map(owners.map((o) => [o.file, o])).values()];
    if (unique.length < 2) continue;
    const senses = unique.map((o) => o.concept.sense);
    const distinctSenses = senses.every(Boolean) && new Set(senses).size === senses.length;
    if (!distinctSenses) {
      problems.push({
        file: unique[0]!.file,
        message: `label "${label}" is also used by ${unique.slice(1).map((o) => o.file).join(', ')}; if these are different meanings, give each entry a distinct "sense", otherwise merge them`,
      });
    }
  }

  for (const entry of entries) {
    const c = entry.concept;
    const name = basename(entry.file, '.md');

    if (c.slug !== name) report(entry, `slug "${c.slug}" must equal the filename "${name}"`);
    for (const [key, list] of [['fields', c.fields], ['topics', c.topics]] as const) {
      if (new Set(list).size !== list.length) report(entry, `${key} lists the same value twice`);
    }

    for (const [section, rule] of Object.entries(SECTIONS)) {
      if (rule.required && !entry.sections[section as SectionName]) {
        report(entry, `missing section "## ${section}" (${rule.purpose})`);
      }
    }

    const words = c.short_definition.split(/\s+/).length;
    if (words > MAX_DEFINITION_WORDS) report(entry, `short_definition has ${words} words (max ${MAX_DEFINITION_WORDS})`);
    if (containsLabel(c.short_definition, c.term)) report(entry, `short_definition uses the term "${c.term}" to define itself`);

    if (![c.term, ...c.aliases].some((label) => containsLabel(c.example_prompt, label))) {
      report(entry, 'example_prompt must use the term or one of its aliases');
    }

    const links: [string, string][] = [
      ...c.related.map((s): [string, string] => ['related', s]),
      ...c.confused_with.map((x): [string, string] => ['confused_with', x.slug]),
      ...(c.broader ? [['broader', c.broader] as [string, string]] : []),
    ];
    for (const [kind, slug] of links) {
      if (slug === c.slug) report(entry, `${kind} points to itself`);
      else if (!bySlug.has(slug)) report(entry, `${kind} points to missing entry "${slug}"`);
    }
    if (c.broader && c.related.includes(c.broader)) {
      report(entry, `"${c.broader}" cannot be both broader and related`);
    }

    for (const { slug } of c.confused_with) {
      const other = bySlug.get(slug);
      if (other && !other.concept.confused_with.some((x) => x.slug === c.slug)) {
        report(entry, `confused_with "${slug}" must be listed on both entries`);
      }
    }

    const seen = new Set<string>([c.slug]);
    for (let next = c.broader; next; next = bySlug.get(next)?.concept.broader) {
      if (seen.has(next)) {
        report(entry, `broader chain loops back through "${next}"`);
        break;
      }
      seen.add(next);
    }

    for (const [section, text] of Object.entries(entry.sections)) {
      if (!text) continue;
      const prose = text.replace(/```[\s\S]*?```/g, '');
      const rules = section === 'Where the name comes from' ? [...AGENT_NOTES, ...ORIGIN_NOTES] : AGENT_NOTES;
      const match = rules.map((re) => re.exec(prose)).find((m) => m !== null);
      if (match) {
        report(entry, `section "## ${section}" contains an agent note ("${match[0]}"); write for the reader without mentioning sources or research`);
      }
    }
  }
  return problems;
}
