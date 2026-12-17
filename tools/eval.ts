import { execFile } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { cpSync, mkdirSync, mkdtempSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);

export type SingleTurnSkill = 'vibe-word' | 'vibe-fix-prompt' | 'vibe-brief' | 'vibe-bug-report' | 'vibe-describe' | 'vibe-explain' | 'vibe-learn';

export type SingleTurnCase = {
  id: string;
  skill: SingleTurnSkill;
  lang: string;
  input: string;
  expect: string[];
};

export type CoachTurn = {
  input: string;
  expectTip: boolean;
  expectTerms?: string[];
};

export type CoachCase = {
  id: string;
  skill: 'vibe-coach';
  lang: string;
  turns: CoachTurn[];
};

export type EvalCase = SingleTurnCase | CoachCase;

export type EvalOptions = { model?: string; judge?: string };

export type JudgeVerdict = { winner: 'skill' | 'baseline' | 'tie'; reason: string };

type Arm = 'skill' | 'baseline';

const BASELINE_PROMPT: Record<SingleTurnSkill, (input: string) => string> = {
  'vibe-word': (input) => `What is the precise English technical term for this? Explain it. ${input}`,
  'vibe-fix-prompt': (input) => `Rewrite this into a better prompt for an AI coding agent: ${input}`,
  'vibe-brief': (input) => `Turn this feature idea into a short implementation brief for a coding agent: ${input}`,
  'vibe-bug-report': (input) => `Turn this into a clear bug report for a coding agent: ${input}`,
  'vibe-describe': (input) => `Turn this UI feedback into specific, actionable design changes for a coding agent: ${input}`,
  'vibe-explain': (input) => `Explain this technical answer in plain words and list the key terms worth learning: ${input}`,
  'vibe-learn': (input) => `Teach me the technical English words I need for this, as a short lesson or a learning roadmap: ${input}`,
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

const TIP_LINE = /(?:^|\n)\s*>?\s*\*?\*?(?:Tip|Mẹo|提示)\s*:/gi;

export function countTips(output: string): number {
  return output.match(TIP_LINE)?.length ?? 0;
}

export type CoachTurnScore = {
  hasTip: boolean;
  tipCount: number;
  maxOneTip: boolean;
  termHit: boolean | undefined;
  pass: boolean;
};

export function scoreCoachTurn(output: string, turn: CoachTurn): CoachTurnScore {
  const tipCount = countTips(output);
  const hasTip = tipCount > 0;
  const maxOneTip = tipCount <= 1;
  const termHit = turn.expectTerms?.length ? hitsExpected(output, turn.expectTerms) : undefined;
  const pass = turn.expectTip ? hasTip && maxOneTip && termHit !== false : !hasTip;
  return { hasTip, tipCount, maxOneTip, termHit, pass };
}

export function buildJudgePrompt(c: SingleTurnCase, responseA: string, responseB: string): string {
  return [
    'You are grading two anonymous AI responses (A and B) to the same user request.',
    `Task type: ${c.skill}. User language: ${c.lang}.`,
    `User input: ${c.input}`,
    c.expect.length ? `Expected domain concept(s): ${c.expect.join(', ')}` : '',
    '',
    'Judge which response is better for a learner working with an AI coding agent:',
    '1. Precision and actionability: names the right concept(s) and gives concrete, usable phrasing or steps.',
    '2. Language discipline: explains in the user\'s language while keeping technical terms in English.',
    '3. Honesty and focus: stays scoped to the request without inventing URLs, sources, or extra fluff.',
    '',
    'Reply with ONLY a JSON object on one line: {"winner":"A"|"B"|"tie","reason":"one short sentence"}',
    '',
    '=== Response A ===',
    responseA,
    '',
    '=== Response B ===',
    responseB,
  ]
    .filter((line) => line !== undefined)
    .join('\n');
}

export function parseJudgeResult(raw: string, skillIsA: boolean): JudgeVerdict | undefined {
  const match = raw.match(/\{[\s\S]*?\}/);
  if (!match) return undefined;
  try {
    const parsed = JSON.parse(match[0]) as { winner?: unknown; reason?: unknown };
    if (parsed.winner !== 'A' && parsed.winner !== 'B' && parsed.winner !== 'tie') return undefined;
    const reason = typeof parsed.reason === 'string' ? parsed.reason.trim() : '';
    const winner = parsed.winner === 'tie' ? 'tie' : (parsed.winner === 'A') === skillIsA ? 'skill' : 'baseline';
    return { winner, reason };
  } catch {
    return undefined;
  }
}

type Score = { term: boolean; language: boolean | undefined; source: boolean };

function score(output: string, c: SingleTurnCase): Score {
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

async function ask(prompt: string, cwd: string, model: string | undefined, session?: { id: string; resume: boolean }): Promise<string> {
  const args = ['-p', prompt, ...(model ? ['--model', model] : [])];
  if (session) args.push(session.resume ? '--resume' : '--session-id', session.id);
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

export async function runEval(cases: EvalCase[], distSkills: string, outDir: string, options: EvalOptions = {}) {
  const { model, judge } = options;
  const withSkill = workspace(distSkills);
  const without = workspace(undefined);
  mkdirSync(outDir, { recursive: true });

  const singleCases = cases.filter((c): c is SingleTurnCase => c.skill !== 'vibe-coach');
  const coachCases = cases.filter((c): c is CoachCase => c.skill === 'vibe-coach');

  const jobs = singleCases.flatMap((c) => (['skill', 'baseline'] as Arm[]).map((arm) => ({ c, arm })));
  const outputs = await pool(jobs, 4, async ({ c, arm }) => {
    const prompt = arm === 'skill' ? `/${c.skill} ${c.input}` : BASELINE_PROMPT[c.skill](c.input);
    const output = await ask(prompt, arm === 'skill' ? withSkill : without, model);
    console.log(`done ${arm.padEnd(8)} ${c.id}`);
    return { id: c.id, arm, prompt, output };
  });

  const verdicts = new Map<string, JudgeVerdict | undefined>();
  if (judge && singleCases.length) {
    await pool(
      singleCases.map((c, idx) => ({ c, idx })),
      4,
      async ({ c, idx }) => {
        const skillOut = outputs.find((o) => o.id === c.id && o.arm === 'skill')!.output;
        const baseOut = outputs.find((o) => o.id === c.id && o.arm === 'baseline')!.output;
        const skillIsA = idx % 2 === 0;
        const prompt = buildJudgePrompt(c, skillIsA ? skillOut : baseOut, skillIsA ? baseOut : skillOut);
        const raw = await ask(prompt, without, judge);
        const verdict = parseJudgeResult(raw, skillIsA);
        verdicts.set(c.id, verdict);
        console.log(`judge ${c.id.padEnd(22)} -> ${verdict?.winner ?? 'parse-error'}`);
      },
    );
  }

  const rows = singleCases.map((c) => {
    const get = (arm: Arm) => outputs.find((o) => o.id === c.id && o.arm === arm)!;
    const skill = get('skill');
    const baseline = get('baseline');
    const verdict = verdicts.get(c.id);
    const judgeLines = judge
      ? ['', '## Pairwise judge', '', `Model: ${judge}`, `Winner: ${verdict?.winner ?? 'parse-error'}`, verdict?.reason ? `Reason: ${verdict.reason}` : '']
      : [];
    writeFileSync(
      join(outDir, `${c.id}.md`),
      [
        `# ${c.id} (${c.skill}, ${c.lang})`,
        '',
        `Input: ${c.input}`,
        `Expected term: ${c.expect.join(' | ')}`,
        ...judgeLines,
        '',
        '## With vibe-words skill',
        '',
        `Prompt: \`${skill.prompt}\``,
        '',
        skill.output,
        '',
        '## Baseline, no skill',
        '',
        `Prompt: \`${baseline.prompt}\``,
        '',
        baseline.output,
        '',
      ].join('\n'),
    );
    return { id: c.id, skill: score(skill.output, c), baseline: score(baseline.output, c), verdict };
  });

  const coachRows = await pool(coachCases, 2, async (c) => {
    const sessionId = randomUUID();
    const setupOut = await ask('/vibe-coach on', withSkill, model, { id: sessionId, resume: false });
    const turnResults: { turn: CoachTurn; output: string; score: CoachTurnScore }[] = [];
    for (const turn of c.turns) {
      const output = await ask(turn.input, withSkill, model, { id: sessionId, resume: true });
      turnResults.push({ turn, output, score: scoreCoachTurn(output, turn) });
    }
    console.log(`done coach    ${c.id}`);
    const report = [
      `# ${c.id} (vibe-coach, ${c.lang})`,
      '',
      '## Setup: `/vibe-coach on`',
      '',
      setupOut,
      '',
      ...turnResults.flatMap((r, i) => [
        `## Turn ${i + 1} (expectTip=${r.turn.expectTip}${r.turn.expectTerms?.length ? `, expect=${r.turn.expectTerms.join('|')}` : ''})`,
        '',
        `Input: ${r.turn.input}`,
        `Result: pass=${r.score.pass}, tips=${r.score.tipCount}, termHit=${mark(r.score.termHit)}`,
        '',
        r.output,
        '',
      ]),
    ].join('\n');
    writeFileSync(join(outDir, `${c.id}.md`), report);

    const expectedTips = turnResults.filter((r) => r.turn.expectTip);
    const expectedQuiet = turnResults.filter((r) => !r.turn.expectTip);
    return {
      id: c.id,
      passed: `${turnResults.filter((r) => r.score.pass).length}/${turnResults.length}`,
      recall: `${expectedTips.filter((r) => r.score.hasTip && r.score.termHit !== false).length}/${expectedTips.length}`,
      quiet: `${expectedQuiet.filter((r) => !r.score.hasTip).length}/${expectedQuiet.length}`,
      maxOne: `${turnResults.filter((r) => r.score.maxOneTip).length}/${turnResults.length}`,
    };
  });

  const total = (arm: Arm, key: keyof Score) => {
    const scored = rows.filter((r) => r[arm][key] !== undefined);
    return `${scored.filter((r) => r[arm][key]).length}/${scored.length}`;
  };

  const summaryLines = [`# Eval run`, '', `model: ${model ?? 'claude default'}`];
  if (judge) summaryLines.push(`judge: ${judge}`);
  summaryLines.push('');

  if (rows.length) {
    summaryLines.push(
      'Automatic proxies: term = used expected English term; lang = answered in user\'s script (vi, zh, hi only); src = cited a URL.' +
        (judge ? ' judge = blinded pairwise winner (skill / baseline / tie).' : ' Pass `--judge <model>` for blinded pairwise grading.'),
      '',
    );
    const header = judge
      ? '| case | skill term | skill lang | skill src | base term | base lang | base src | judge |'
      : '| case | skill term | skill lang | skill src | base term | base lang | base src |';
    const sep = judge ? '| --- | --- | --- | --- | --- | --- | --- | --- |' : '| --- | --- | --- | --- | --- | --- | --- |';
    summaryLines.push(header, sep);
    for (const r of rows) {
      const base = `| ${r.id} | ${mark(r.skill.term)} | ${mark(r.skill.language)} | ${mark(r.skill.source)} | ${mark(r.baseline.term)} | ${mark(r.baseline.language)} | ${mark(r.baseline.source)} |`;
      summaryLines.push(judge ? `${base} ${r.verdict?.winner ?? 'err'} |` : base);
    }
    const judgeTotals = judge
      ? ` ${rows.filter((r) => r.verdict?.winner === 'skill').length}W/${rows.filter((r) => r.verdict?.winner === 'tie').length}T/${rows.filter((r) => r.verdict?.winner === 'baseline').length}L |`
      : '';
    summaryLines.push(
      `| **total** | ${total('skill', 'term')} | ${total('skill', 'language')} | ${total('skill', 'source')} | ${total('baseline', 'term')} | ${total('baseline', 'language')} | ${total('baseline', 'source')} |${judgeTotals}`,
      '',
    );
  }

  if (coachRows.length) {
    summaryLines.push(
      '## Multi-turn vibe-coach',
      '',
      'recall = tip shown with expected term when a vague phrase was used; quiet = no tip when input was clear or already tipped; max1 = at most one tip per turn.',
      '',
      '| case | turns pass | recall | quiet | max1 |',
      '| --- | --- | --- | --- | --- |',
      ...coachRows.map((r) => `| ${r.id} | ${r.passed} | ${r.recall} | ${r.quiet} | ${r.maxOne} |`),
      '',
    );
  }

  const summary = summaryLines.join('\n');
  writeFileSync(join(outDir, 'SUMMARY.md'), summary);
  return { summary };
}
