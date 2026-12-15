import { readFileSync } from 'node:fs';
import type { CollectionFile } from './collections.ts';
import type { Entry, Problem } from './dictionary.ts';

export type Sentence = {
  say: string;
  meaning?: string;
  when: string;
  aiDoes?: string;
  words: string[];
};

export type SentenceGroup = {
  id: string;
  title: string;
  collection?: string;
  note?: string;
  rows: Sentence[];
};

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function groupSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

type DraftRow = {
  say: string;
  meaning?: string;
  when?: string;
  aiDoes?: string;
  words?: string[];
};

function parseWordList(raw: string): string[] | undefined {
  const match = /^\[([\s\S]*)\]$/.exec(raw.trim());
  if (!match) return undefined;
  const inner = (match[1] ?? '').trim();
  if (!inner) return [];
  const items = inner.split(',').map((s) => s.trim());
  if (items.some((s) => !SLUG_RE.test(s))) return undefined;
  return items;
}

export function parsePatterns(file: string, text: string): { groups: SentenceGroup[]; problems: Problem[] } {
  const groups: SentenceGroup[] = [];
  const problems: Problem[] = [];
  const seenGroups = new Set<string>();
  const seenSentences = new Set<string>();

  let currentGroup: SentenceGroup | undefined;
  let currentRow: DraftRow | undefined;

  const report = (message: string) => problems.push({ file, message });

  const flushRow = () => {
    if (!currentRow || !currentGroup) {
      currentRow = undefined;
      return;
    }
    if (!currentRow.when) {
      report(`sentence "${currentRow.say}" is missing "- when:"`);
    } else {
      currentGroup.rows.push({
        say: currentRow.say,
        ...(currentRow.meaning ? { meaning: currentRow.meaning } : {}),
        when: currentRow.when,
        ...(currentRow.aiDoes ? { aiDoes: currentRow.aiDoes } : {}),
        words: currentRow.words ?? [],
      });
    }
    currentRow = undefined;
  };

  const flushGroup = () => {
    flushRow();
    if (currentGroup && currentGroup.rows.length === 0) {
      report(`group "## ${currentGroup.title}" has no sentences`);
    }
    currentGroup = undefined;
  };

  for (const line of text.replace(/\r/g, '').split('\n')) {
    if (line.startsWith('## ')) {
      flushGroup();
      const title = line.slice(3).trim();
      const id = groupSlug(title);
      if (!title || !id) {
        report('empty group heading "##"');
      } else if (seenGroups.has(id)) {
        report(`duplicate group "${title}"`);
      } else {
        seenGroups.add(id);
        currentGroup = { id, title, rows: [] };
        groups.push(currentGroup);
      }
      continue;
    }

    if (line.startsWith('### ')) {
      flushRow();
      const say = line.slice(4).trim();
      if (!currentGroup) {
        report(`sentence "${say}" appears before any "## group" heading`);
      } else if (!say) {
        report(`empty sentence heading "###" in group "## ${currentGroup.title}"`);
      } else if (seenSentences.has(say)) {
        report(`duplicate sentence "${say}"`);
      } else {
        seenSentences.add(say);
        currentRow = { say };
      }
      continue;
    }

    if (currentRow) {
      if (!line.trim()) continue;
      const match = /^- ([a-z_]+):\s*(.+)$/.exec(line);
      if (!match) {
        report(`unexpected line inside sentence "${currentRow.say}": ${line.trim()}`);
        continue;
      }
      const [, key, rawVal = ''] = match;
      const value = rawVal.trim();
      if (key === 'meaning') currentRow.meaning = value;
      else if (key === 'when') currentRow.when = value;
      else if (key === 'ai_does') currentRow.aiDoes = value;
      else if (key === 'words') {
        const list = parseWordList(value);
        if (!list) report(`words must be a [slug, ...] list on "${currentRow.say}"`);
        else currentRow.words = list;
      } else {
        report(`unknown sentence field "${key}" on "${currentRow.say}"`);
      }
      continue;
    }

    if (currentGroup) {
      if (!line.trim()) continue;
      const match = /^([a-z_]+):\s*(.+)$/.exec(line);
      if (!match) {
        report(`unexpected line inside group "## ${currentGroup.title}": ${line.trim()}`);
        continue;
      }
      const [, key, rawVal = ''] = match;
      const value = rawVal.trim();
      if (key === 'collection') {
        if (!SLUG_RE.test(value)) report(`collection "${value}" must be kebab-case on "## ${currentGroup.title}"`);
        else currentGroup.collection = value;
      } else if (key === 'note') {
        currentGroup.note = value;
      } else {
        report(`unknown group field "${key}" on "## ${currentGroup.title}"`);
      }
    }
  }

  flushGroup();
  return { groups: groups.filter((g) => g.rows.length > 0), problems };
}

export function loadPatterns(path: string): { groups: SentenceGroup[]; problems: Problem[] } {
  return parsePatterns('prompt-patterns.md', readFileSync(path, 'utf8'));
}

export function checkPatterns(
  file: string,
  groups: SentenceGroup[],
  entries: Entry[],
  collections: CollectionFile[],
): Problem[] {
  const entrySlugs = new Set(entries.map((e) => e.concept.slug));
  const collectionSlugs = new Set(collections.map((c) => c.collection.slug));
  const problems: Problem[] = [];
  const report = (message: string) => problems.push({ file, message });

  for (const group of groups) {
    if (group.collection && !collectionSlugs.has(group.collection)) {
      report(`group "## ${group.title}" points to missing collection "${group.collection}"`);
    }
    for (const row of group.rows) {
      const seen = new Set<string>();
      for (const slug of row.words) {
        if (seen.has(slug)) report(`sentence "${row.say}" lists word "${slug}" twice`);
        else if (!entrySlugs.has(slug)) report(`sentence "${row.say}" points to missing entry "${slug}"`);
        seen.add(slug);
      }
    }
  }
  return problems;
}
