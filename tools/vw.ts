import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, checkSkills, type BuildPaths } from './build.ts';
import { checkCollections, loadCollections, type CollectionFile } from './collections.ts';
import { loadDictionary, type Entry } from './dictionary.ts';
import { runEval, type EvalCase } from './eval.ts';
import { checkEnglishProse } from './prose.ts';
import { parseNotebook } from './seed.ts';
import { TRACKS } from './schema.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const paths: BuildPaths = {
  root,
  dictionary: join(root, 'dictionary'),
  collections: join(root, 'collections'),
  skills: join(root, 'skills'),
  dist: join(root, 'dist'),
  fallback: join(root, 'fallback'),
};
const draftPaths: BuildPaths = { ...paths, dist: join(root, '.cache', 'drafts'), fallback: join(root, '.cache', 'drafts', 'fallback') };
const notebookText = join(root, 'seed', 'notebook-301.txt');
const notebookJson = join(root, 'seed', 'notebook-301.json');

// `--files a,b` limits check and sources to those dictionary or collection slugs, so parallel writers see only their own problems.
const scopeFlag = process.argv.indexOf('--files');
const scope = scopeFlag === -1 ? undefined : new Set((process.argv[scopeFlag + 1] ?? '').split(',').filter(Boolean));
const inScope = (path: string) => !scope || scope.has(basename(path.split(':')[0] ?? '', '.md'));

function loadOrFail(): { entries: Entry[]; collections: CollectionFile[] } {
  const dictionary = loadDictionary(paths.dictionary);
  const { collections, problems: collectionProblems } = loadCollections(paths.collections);
  const messages = [
    ...dictionary.problems.map((p) => `dictionary/${p.file}: ${p.message}`),
    ...[...collectionProblems, ...checkCollections(collections, dictionary.entries)].map((p) => `collections/${p.file}: ${p.message}`),
    ...checkSkills(paths.skills),
    ...checkEnglishProse(root),
  ].filter(inScope);
  if (messages.length) {
    for (const m of messages) console.error(m);
    console.error(`\n${messages.length} problem(s).`);
    process.exit(1);
  }
  return { entries: dictionary.entries, collections };
}

const commands: Record<string, { help: string; run: (args: string[]) => void | Promise<void> }> = {
  check: {
    help: 'Validate every entry, collection, skill and the links between them.',
    run() {
      const { entries, collections } = loadOrFail();
      console.log(`ok: ${entries.length} entries, ${collections.length} collections, 0 problems`);
    },
  },
  build: {
    help: 'Build the learning path. --drafts includes drafts. --reference builds all eligible terms in a separate .cache directory.',
    run(args) {
      const { entries, collections } = loadOrFail();
      const drafts = args.includes('--drafts');
      const reference = args.includes('--reference');
      const minStatus = drafts ? 'draft' : 'verified';
      const referenceDist = join(root, '.cache', drafts ? 'reference-drafts' : 'reference');
      const output = reference
        ? { ...paths, dist: referenceDist, fallback: join(referenceDist, 'fallback') }
        : drafts ? draftPaths : paths;
      const result = build(output, entries, collections, minStatus, reference ? 'reference' : 'learning-path');
      console.log(`built ${result.skills.join(', ')} with ${result.entries} entries and ${result.collections} collections (${minStatus === 'verified' ? 'verified only' : 'drafts included'})`);
    },
  },
  seed: {
    help: 'Parse seed/notebook-301.txt into seed/notebook-301.json.',
    run() {
      const candidates = parseNotebook(readFileSync(notebookText, 'utf8'));
      writeFileSync(notebookJson, `${JSON.stringify(candidates, null, 2)}\n`);
      console.log(`wrote ${candidates.length} candidates to seed/notebook-301.json`);
    },
  },
  stats: {
    help: 'Show the learning path per track (words, reviewed), and how many entries are reference only.',
    run() {
      const { entries, collections } = loadOrFail();
      const status = new Map(entries.map((e) => [e.concept.slug, e.concept.status]));
      const tracks: Record<string, { sets: number; words: number; reviewed: number }> = {};
      const onPath = new Set<string>();
      for (const track of TRACKS) {
        const sets = collections.filter((c) => c.collection.path?.track === track);
        const words = new Set(sets.flatMap((c) => c.collection.terms));
        for (const w of words) onPath.add(w);
        tracks[track] = { sets: sets.length, words: words.size, reviewed: [...words].filter((w) => status.get(w) !== 'draft').length };
      }
      console.table(tracks);
      console.log(`learning path: ${onPath.size} words; reference only (not shipped): ${entries.length - onPath.size} entries`);
    },
  },
  sources: {
    help: 'Open every source URL and report the ones that do not answer 2xx.',
    async run() {
      const { entries } = loadOrFail();
      const urls = [...new Set(entries.filter((e) => inScope(e.file)).flatMap((e) => e.concept.sources.map((s) => s.url)))];
      const results = await Promise.all(
        urls.map(async (url) => {
          try {
            const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15_000), headers: { 'user-agent': 'Mozilla/5.0 vibe-words-link-check' } });
            return { url, status: String(res.status) };
          } catch (error) {
            return { url, status: (error as Error).name };
          }
        }),
      );
      const bad = results.filter((r) => !r.status.startsWith('2'));
      for (const r of bad) console.error(`${r.status} ${r.url}`);
      console.log(`${urls.length - bad.length}/${urls.length} source URLs answered 2xx`);
      if (bad.length) process.exit(1);
    },
  },
  eval: {
    help: 'Run evals/cases.json through `claude -p` with and without the skills. --model <name>, --only <id,id>.',
    async run(args) {
      const { entries, collections } = loadOrFail();
      build(draftPaths, entries, collections, 'draft');
      const flag = (name: string) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
      const only = flag('--only')?.split(',');
      const cases = (JSON.parse(readFileSync(join(root, 'evals', 'cases.json'), 'utf8')) as EvalCase[]).filter((c) => !only || only.includes(c.id));
      const outDir = join(root, 'evals', 'runs', new Date().toISOString().replace(/[:.]/g, '-'));
      const result = await runEval(cases, join(draftPaths.dist, 'skills'), outDir, flag('--model'));
      console.log(`\n${result.summary}\nDetails: ${outDir}`);
    },
  },
  try: {
    help: 'Build with drafts and install the skills into .claude/skills/ of this repo for local testing.',
    run() {
      const { entries, collections } = loadOrFail();
      const { skills } = build(draftPaths, entries, collections, 'draft');
      const target = join(root, '.claude', 'skills');
      mkdirSync(target, { recursive: true });
      for (const name of skills) {
        const destination = join(target, name);
        rmSync(destination, { recursive: true, force: true });
        cpSync(join(draftPaths.dist, 'skills', name), destination, { recursive: true });
      }
      console.log('installed into .claude/skills/. Open Claude Code in this repo to use the skills.');
    },
  },
};

const [name = 'help', ...args] = process.argv.slice(2);
const command = commands[name];
if (!command) {
  console.log('usage: node tools/vw.ts <command>\n');
  for (const [n, c] of Object.entries(commands)) console.log(`  ${n.padEnd(8)} ${c.help}`);
  process.exit(name === 'help' ? 0 : 1);
}
await command.run(args);
