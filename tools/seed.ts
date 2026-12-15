import type { Field } from './schema.ts';
import { normalizeLabel, type Entry } from './dictionary.ts';

export type Candidate = {
  group: number;
  groupTitle: string;
  term: string;
  gloss_vi: string;
  target: Field | 'prompt-pattern';
};

const GROUP_TARGET: Record<number, Candidate['target']> = {
  1: 'ai-agents',
  2: 'backend-database',
  3: 'backend-database',
  4: 'backend-database',
  5: 'backend-database',
  6: 'backend-database',
  7: 'testing-debugging',
  8: 'security',
  9: 'deploy-ops',
  10: 'dev-slang',
  11: 'game-design',
  12: 'prompt-pattern',
};

const GROUP_HEADER = /^(\d+)\. (.+?) · (\d+) từ$/;
const ITEM = /^(.+?) — (.+)$/;

export function parseNotebook(text: string): Candidate[] {
  const candidates: Candidate[] = [];
  const declared = new Map<number, number>();
  let group: { n: number; title: string } | undefined;

  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line || line === 'Back to top') continue;
    const header = GROUP_HEADER.exec(line);
    if (header) {
      group = { n: Number(header[1]), title: header[2]! };
      declared.set(group.n, Number(header[3]));
      continue;
    }
    if (!group) continue;
    const item = ITEM.exec(line);
    if (item) {
      candidates.push({
        group: group.n,
        groupTitle: group.title,
        term: item[1]!.trim(),
        gloss_vi: item[2]!.trim(),
        target: GROUP_TARGET[group.n] ?? 'prompt-pattern',
      });
    } else {
      const last = candidates.at(-1);
      if (!last) throw new Error(`text before the first item: "${line}"`);
      const pageBreakArtifact = last.gloss_vi.endsWith(line) || line.split(' ').every((w) => w.length <= 1);
      if (!pageBreakArtifact) last.gloss_vi = `${last.gloss_vi} ${line}`;
    }
  }

  for (const [n, count] of declared) {
    const found = candidates.filter((c) => c.group === n).length;
    if (found !== count) throw new Error(`group ${n} declares ${count} items but ${found} were parsed`);
  }
  return candidates;
}

// Notebook lines that name a concept by a phrase no entry uses as a label.
const COVERED_BY: Record<string, string> = {
  'retry with exponential backoff': 'exponential-backoff',
  'mock / stub / spy': 'test-double',
};

function candidateLabels(term: string): string[] {
  return [term, ...term.split(/ \/ | vs /), COVERED_BY[term] ?? ''].filter(Boolean).map(normalizeLabel);
}

export function coverage(candidates: Candidate[], entries: Entry[]) {
  const labels = new Set(entries.flatMap((e) => [e.concept.term, ...e.concept.aliases, e.concept.slug]).map(normalizeLabel));
  const terms = candidates.filter((c) => c.target !== 'prompt-pattern');
  const done = terms.filter((c) => candidateLabels(c.term).some((l) => labels.has(l)));
  const missing = terms.filter((c) => !done.includes(c));
  return { total: terms.length, done, missing };
}
