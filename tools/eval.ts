import { execFile } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);

export type EvalCase = { id: string; skill: 'vibe-word' | 'vibe-fix-prompt'; lang: string; input: string; expect: string[] };

type Arm = 'skill' | 'baseline';

const BASELINE_PROMPT: Record<EvalCase['skill'], (input: string) => string> = {
  'vibe-word': (input) => `What is the precise English technical term for this? Explain it. ${input}`,
  'vibe-fix-prompt': (input) => `Rewrite this into a better prompt for an AI coding agent: ${input}`,
};

export function hitsExpected(output: string, expect: string[]): boolean {
  const text = output.toLowerCase();
  return expect.some((term) => text.includes(term.toLowerCase()));
}

const SCRIPT_CHECK: Record<string, RegExp> = {
  vi: /[ăâđêôơưĩũạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/giu,
  zh: /\p{Script=Han}/gu,
  hi: /\p{Script=Devanagari}/gu,
};

export function inUserLanguage(output: string, lang: string): boolean | undefined {
  const pattern = SCRIPT_CHECK[lang];
  if (lang === 'en') return true;
  if (!pattern) return undefined;
  return (output.match(pattern)?.length ?? 0) >= 20;
}

type Score = { term: boolean; language: boolean | undefined; source: boolean };

function score(output: string, c: EvalCase): Score {
  return { term: hitsExpected(output, c.expect), language: inUserLanguage(output, c.lang), source: /https?:\/\//.test(output) };
}

const mark = (v: boolean | undefined) => (v === undefined ? 'n/a' : v ? 'yes' : 'no');

function workspace(distSkills: string | undefined): string {
  const dir = mkdtempSync(join(tmpdir(), 'vw-eval-'));
  if (distSkills) {
    const target = join(dir, '.claude', 'skills');
    mkdirSync(target, { recursive: true });
    for (const name of readdirSync(distSkills)) cpSync(join(distSkills, name), join(target, name), { recursive: true });
  }
  return dir;
}

async function ask(prompt: string, cwd: string, model: string | undefined): Promise<string> {
  const args = ['-p', prompt, ...(model ? ['--model', model] : [])];
  try {
    const { stdout } = await run('claude', args, { cwd, timeout: 240_000, maxBuffer: 10_000_000 });
    return stdout.trim();
  } catch (error) {
    return `ERROR: ${(error as Error).message}`;
  }
}

async function pool<T, R>(items: T[], size: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        results[i] = await fn(items[i]!);
      }
    }),
  );
  return results;
}

export async function runEval(cases: EvalCase[], distSkills: string, outDir: string, model: string | undefined) {
  const withSkill = workspace(distSkills);
  const without = workspace(undefined);
  mkdirSync(outDir, { recursive: true });

  const jobs = cases.flatMap((c) => (['skill', 'baseline'] as Arm[]).map((arm) => ({ c, arm })));
  const outputs = await pool(jobs, 4, async ({ c, arm }) => {
    const prompt = arm === 'skill' ? `/${c.skill} ${c.input}` : BASELINE_PROMPT[c.skill](c.input);
    const output = await ask(prompt, arm === 'skill' ? withSkill : without, model);
    console.log(`done ${arm.padEnd(8)} ${c.id}`);
    return { id: c.id, arm, prompt, output };
  });

  const rows = cases.map((c) => {
    const get = (arm: Arm) => outputs.find((o) => o.id === c.id && o.arm === arm)!;
    const skill = get('skill');
    const baseline = get('baseline');
    writeFileSync(
      join(outDir, `${c.id}.md`),
      [`# ${c.id} (${c.skill}, ${c.lang})`, '', `Input: ${c.input}`, `Expected term: ${c.expect.join(' | ')}`, '',
        `## With vibe-words skill`, '', `Prompt: \`${skill.prompt}\``, '', skill.output, '',
        `## Baseline, no skill`, '', `Prompt: \`${baseline.prompt}\``, '', baseline.output, ''].join('\n'),
    );
    return { id: c.id, skill: score(skill.output, c), baseline: score(baseline.output, c) };
  });

  const total = (arm: Arm, key: keyof Score) => {
    const scored = rows.filter((r) => r[arm][key] !== undefined);
    return `${scored.filter((r) => r[arm][key]).length}/${scored.length}`;
  };
  const summary = [
    `# Eval run`, '', `model: ${model ?? 'claude default'}`, '',
    'Automatic proxies only: term = used the expected English term; lang = answered in the user\'s script (vi, zh, hi only); src = cited a URL. Read the per-case files to judge quality.', '',
    '| case | skill term | skill lang | skill src | base term | base lang | base src |', '| --- | --- | --- | --- | --- | --- | --- |',
    ...rows.map((r) => `| ${r.id} | ${mark(r.skill.term)} | ${mark(r.skill.language)} | ${mark(r.skill.source)} | ${mark(r.baseline.term)} | ${mark(r.baseline.language)} | ${mark(r.baseline.source)} |`),
    `| **total** | ${total('skill', 'term')} | ${total('skill', 'language')} | ${total('skill', 'source')} | ${total('baseline', 'term')} | ${total('baseline', 'language')} | ${total('baseline', 'source')} |`, '',
  ].join('\n');
  writeFileSync(join(outDir, 'SUMMARY.md'), summary);
  return { summary };
}
