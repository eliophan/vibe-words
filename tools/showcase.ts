// Runs each showcase case with and without the skills and saves both real outputs for the website's "What the skill changes" section.
// Usage: node tools/showcase.ts [--model sonnet] [skill ...]
import { execFile } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

type ShowcaseCase = { skill: string; input: string; baseline: string };
type ShowcaseResult = ShowcaseCase & { model: string; date: string; before: string; after: string };

const run = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const casesFile = join(root, 'evals', 'showcase.json');
const outFile = join(root, 'site', 'src', 'content', 'showcase.json');
const skillsDir = join(root, '.cache', 'drafts', 'skills');

function fixture(withSkills: boolean): string {
  const dir = mkdtempSync(join(tmpdir(), 'vw-showcase-'));
  writeFileSync(join(dir, 'README.md'), '# Profile demo\n\nRun tests with `npm test`. The profile form lives in src/profile.ts.\n');
  writeFileSync(join(dir, 'package.json'), '{ "scripts": { "test": "node --test" } }\n');
  mkdirSync(join(dir, 'src'));
  writeFileSync(join(dir, 'src', 'profile.ts'), 'export async function saveProfile(draft: { name: string }) {\n  await fetch("/api/profile", { method: "PUT", body: JSON.stringify(draft) });\n  closeForm();\n}\n\ndeclare function closeForm(): void;\n');
  if (withSkills) cpSync(skillsDir, join(dir, '.claude', 'skills'), { recursive: true });
  return dir;
}

async function ask(prompt: string, withSkills: boolean, model: string): Promise<string> {
  const cwd = fixture(withSkills);
  try {
    const { stdout } = await run('claude', ['-p', prompt, '--model', model, '--tools', 'Read,Glob,Grep', '--no-session-persistence'], { cwd, timeout: 240_000, maxBuffer: 10_000_000 });
    if (!stdout.trim() || stdout.includes('API Error')) throw new Error(`empty or failed output for: ${prompt}`);
    return stdout.trim();
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

const args = process.argv.slice(2);
const modelFlag = args.indexOf('--model');
const model = modelFlag === -1 ? 'sonnet' : (args[modelFlag + 1] ?? 'sonnet');
const only = args.filter((a, i) => !a.startsWith('--') && i !== modelFlag + 1);
const cases = (JSON.parse(readFileSync(casesFile, 'utf8')) as ShowcaseCase[]).filter((c) => !only.length || only.includes(c.skill));
let saved: ShowcaseResult[] = [];
try { saved = JSON.parse(readFileSync(outFile, 'utf8')) as ShowcaseResult[]; } catch {}

const date = new Date().toISOString().slice(0, 10);
const fresh = await Promise.all(cases.map(async (c) => {
  const [after, before] = await Promise.all([ask(`/${c.skill} ${c.input}`, true, model), ask(c.baseline, false, model)]);
  console.log(`ran ${c.skill}`);
  return { ...c, model, date, before, after };
}));
const merged = [...saved.filter((s) => !fresh.some((f) => f.skill === s.skill)), ...fresh];
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, `${JSON.stringify(merged, null, 2)}\n`);
console.log(`saved ${fresh.length} showcase case(s) to site/src/content/showcase.json`);
