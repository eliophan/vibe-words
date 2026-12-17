import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import { build, checkBundle, renderIndex, renderLlmsTxt, selectCollections, sortEntries } from './build.ts';
import { checkCollections, loadCollections, parseCollection, type CollectionFile } from './collections.ts';
import { checkEntries, loadDictionary, parseEntry, type Entry } from './dictionary.ts';
import { countTips, hitsExpected, inUserLanguage, parseJudgeResult, scoreCoachTurn } from './eval.ts';
import { checkPatterns, loadPatterns, parsePatterns } from './patterns.ts';
import { checkEnglishProse, findNonEnglish } from './prose.ts';

const root = join(import.meta.dirname, '..');

const BODY = `
## Explanation
Plain words.

## Why it exists
A root problem.

## Where the name comes from
An origin.

## When prompting AI
Say the word.
`;

type Overrides = Record<string, unknown>;

function yamlOf(fields: Overrides): string {
  return Object.entries(fields)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
    .join('\n');
}

function entryText(overrides: Overrides = {}, body = BODY): string {
  const fields: Overrides = {
    term: 'retry storm',
    slug: 'retry-storm',
    fields: ['backend-database'],
    topics: ['retries'],
    level: 'intermediate',
    short_definition: 'Many clients repeat failed requests at once and overload a server that was already struggling.',
    example_prompt: 'Add jitter to our client retries so a brief outage cannot turn into a retry storm.',
    ai_mistake: 'It adds fixed-delay retries to every client, which all fire together.',
    sources: [{ title: 'Example source', url: 'https://example.com/source' }],
    updated: '2026-12-15',
    ...overrides,
  };
  return `---\n${yamlOf(fields)}\n---\n${body}`;
}

function entry(file: string, overrides: Overrides = {}, body = BODY): Entry {
  const parsed = parseEntry(file, entryText(overrides, body));
  assert.ok('entry' in parsed, `fixture should parse: ${JSON.stringify(parsed)}`);
  return parsed.entry;
}

function problemsOf(entries: Entry[]): string[] {
  return checkEntries(entries).map((p) => p.message);
}

function parseProblems(overrides: Overrides, body = BODY): string[] {
  const parsed = parseEntry('retry-storm.md', entryText(overrides, body));
  assert.ok('problems' in parsed, 'expected the entry to be rejected');
  return parsed.problems.map((p) => p.message);
}

const FILE = 'retry-storm.md';

describe('vw check', () => {
  test('accepts a complete entry', () => {
    assert.deepEqual(problemsOf([entry(FILE)]), []);
  });

  test('rejects an entry with no sources', () => {
    assert.match(parseProblems({ sources: [] }).join('\n'), /at least one real source/);
  });

  test('rejects unknown frontmatter keys', () => {
    assert.match(parseProblems({ colour: 'red' }).join('\n'), /colour/);
  });

  test('rejects an unknown body section', () => {
    assert.match(parseProblems({}, `${BODY}\n## Trivia\nx`).join('\n'), /unknown section "## Trivia"/);
  });

  test('requires the root-cause and origin sections', () => {
    const body = BODY.replace(/## Why it exists[\s\S]*?(?=## Where)/, '').replace(/## Where the name comes from[\s\S]*?(?=## When)/, '');
    const messages = problemsOf([entry(FILE, {}, body)]).join('\n');
    assert.match(messages, /missing section "## Why it exists"/);
    assert.match(messages, /missing section "## Where the name comes from"/);
  });

  test('slug must match the filename', () => {
    assert.match(problemsOf([entry('storm.md')]).join('\n'), /slug "retry-storm" must equal the filename "storm"/);
  });

  test('one entry can belong to several fields and topics', () => {
    const multi = entry(FILE, { fields: ['backend-database', 'deploy-ops', 'vibe-coding'], topics: ['retries', 'outages'] });
    assert.deepEqual(problemsOf([multi]), []);
  });

  test('an entry needs at least one field, from the known list', () => {
    assert.match(parseProblems({ fields: [] }).join('\n'), /at least one field/);
    assert.match(parseProblems({ fields: ['cooking'] }).join('\n'), /fields\.0/);
  });

  test('fields cannot repeat', () => {
    assert.match(problemsOf([entry(FILE, { fields: ['security', 'security'] })]).join('\n'), /fields lists the same value twice/);
  });

  test('the dictionary folder is flat', () => {
    const dir = mkdtempSync(join(tmpdir(), 'vw-flat-'));
    mkdirSync(join(dir, 'security'));
    writeFileSync(join(dir, 'security', 'retry-storm.md'), entryText());
    assert.match(loadDictionary(dir).problems.map((p) => p.message).join('\n'), /the dictionary is flat/);
  });

  test('links must point to existing entries', () => {
    assert.match(problemsOf([entry(FILE, { related: ['thundering-herd'] })]).join('\n'), /related points to missing entry "thundering-herd"/);
  });

  test('confused_with must be listed on both entries', () => {
    const a = entry(FILE, { confused_with: [{ slug: 'retry', difference: 'x' }] });
    const b = entry('retry.md', { term: 'retry', slug: 'retry', example_prompt: 'Retry the call.' });
    assert.match(problemsOf([a, b]).join('\n'), /confused_with "retry" must be listed on both entries/);
  });

  test('two entries cannot share a label', () => {
    const a = entry(FILE, { aliases: ['request storm'] });
    const b = entry('request-storms.md', { term: 'request storms', slug: 'request-storms', example_prompt: 'Stop the request storms.' });
    assert.match(problemsOf([a, b]).join('\n'), /label "request storm" is also used by/);
  });

  const tokenLlm = { term: 'token', slug: 'token-llm', example_prompt: 'Count the token usage.', short_definition: 'A small piece of text a model reads.' };
  const accessToken = { term: 'token', slug: 'access-token', example_prompt: 'Rotate the token.', short_definition: 'A string that proves a client may call an API.' };

  test('the same word with two meanings needs a sense on each entry', () => {
    const messages = problemsOf([entry('token-llm.md', tokenLlm), entry('access-token.md', { ...accessToken, sense: 'authentication' })]).join('\n');
    assert.match(messages, /label "token" is also used by .*give each entry a distinct "sense"/);
  });

  test('distinct senses make a shared word legal', () => {
    const a = entry('token-llm.md', { ...tokenLlm, sense: 'language models' });
    const b = entry('access-token.md', { ...accessToken, sense: 'authentication' });
    assert.deepEqual(problemsOf([a, b]), []);
    const index = renderIndex([a, b]);
    assert.match(index, /\*\*token \(language models\)\*\*/);
    assert.match(index, /\*\*token \(authentication\)\*\*/);
  });

  test('example_prompt must use the term', () => {
    assert.match(problemsOf([entry(FILE, { example_prompt: 'Make the retries nicer.' })]).join('\n'), /example_prompt must use the term/);
  });

  test('a definition cannot use the word it defines', () => {
    assert.match(problemsOf([entry(FILE, { short_definition: 'A retry storm is a storm of retries.' })]).join('\n'), /uses the term "retry storm" to define itself/);
  });

  test('a definition stays short', () => {
    const long = Array.from({ length: 30 }, () => 'word').join(' ');
    assert.match(problemsOf([entry(FILE, { short_definition: long })]).join('\n'), /has 30 words/);
  });

  test('broader chains cannot loop', () => {
    const a = entry(FILE, { broader: 'retry' });
    const b = entry('retry.md', { term: 'retry', slug: 'retry', example_prompt: 'Retry the call.', broader: 'retry-storm' });
    assert.match(problemsOf([a, b]).join('\n'), /broader chain loops/);
  });

  test('rejects agent notes in body sections', () => {
    const cases = [
      BODY.replace('Plain words.', 'I opened the docs.'),
      BODY.replace('Plain words.', 'The cited source agrees.'),
      BODY.replace('A root problem.', 'The sources do not say why.'),
      BODY.replace('An origin.', 'The history is not documented.'),
    ];
    for (const body of cases) {
      assert.match(problemsOf([entry(FILE, {}, body)]).join('\n'), /contains an agent note/);
    }
  });

  test('allows legitimate wording about sources and undocumented concepts', () => {
    const body = BODY
      .replace('Plain words.', 'Supply the source documents yourself and say "no source found".')
      .replace('A root problem.', 'A team often relies on undocumented assumptions.')
      .replace('Say the word.', 'Say the word.\n\n```ts\n// I opened the cited source and the history is not documented.\n```');
    assert.deepEqual(problemsOf([entry(FILE, {}, body)]), []);
  });
});

describe('the real dictionary', () => {
  test('passes every check', () => {
    const { entries, problems } = loadDictionary(join(root, 'dictionary'));
    assert.deepEqual(problems, []);
    assert.ok(entries.length > 0, 'dictionary should not be empty');
  });
});

describe('vw build', () => {
  const pathSet = (overrides: Overrides = {}) => collectionFile({ terms: ['retry', 'retry-storm'], path: { track: 'core', step: 1 }, ...overrides });

  test('the bundle check passes after a release build and fails once an entry changes', () => {
    const dir = mkdtempSync(join(tmpdir(), 'vw-bundle-'));
    const paths = { root: dir, dictionary: join(dir, 'dictionary'), collections: join(dir, 'collections'), skills: join(dir, 'skills') };
    mkdirSync(paths.dictionary);
    mkdirSync(join(paths.skills, 'vibe-word'), { recursive: true });
    writeFileSync(join(paths.skills, 'vibe-word', 'SKILL.md'), '---\nname: vibe-word\ndescription: d\n---\n');
    mkdirSync(join(paths.skills, 'vibe-coach'));
    writeFileSync(join(paths.skills, 'vibe-coach', 'SKILL.md'), '---\nname: vibe-coach\ndescription: d\n---\n');
    mkdirSync(join(paths.skills, 'vibe-fix-prompt'));
    writeFileSync(join(paths.skills, 'vibe-fix-prompt', 'SKILL.md'), '---\nname: vibe-fix-prompt\ndescription: d\n---\n');
    writeFileSync(join(paths.dictionary, FILE), 'entry text');
    const shipped = [entry(FILE)];
    assert.match(checkBundle(paths, shipped, []).join(), /out of date/);
    build(paths, shipped, []);
    assert.deepEqual(checkBundle(paths, shipped, []), []);
    assert.deepEqual(readdirSync(join(paths.skills, 'vibe-word', 'references', 'dictionary')), [FILE]);
    assert.deepEqual(readdirSync(join(paths.skills, 'vibe-coach', 'references')), ['index.md']);
    assert.deepEqual(readdirSync(join(paths.skills, 'vibe-fix-prompt', 'references')), ['index.md']);
    writeFileSync(join(paths.dictionary, FILE), 'edited entry text');
    assert.match(checkBundle(paths, shipped, []).join(), /skills\/vibe-word\/references: out of date/);
  });

  test('vibe-learn ships the learning paths and the index, without the full dictionary', () => {
    const dir = mkdtempSync(join(tmpdir(), 'vw-learn-'));
    const paths = { root: dir, dictionary: join(dir, 'dictionary'), collections: join(dir, 'collections'), skills: join(dir, 'skills') };
    mkdirSync(paths.dictionary);
    mkdirSync(join(paths.skills, 'vibe-learn'), { recursive: true });
    writeFileSync(join(paths.skills, 'vibe-learn', 'SKILL.md'), '---\nname: vibe-learn\ndescription: d\n---\n');
    writeFileSync(join(paths.dictionary, FILE), 'entry text');
    const shipped = [entry(FILE)];
    build(paths, shipped, []);
    assert.deepEqual(readdirSync(join(paths.skills, 'vibe-learn', 'references')).sort(), ['index.md', 'learning-paths.md']);
    assert.deepEqual(checkBundle(paths, shipped, []), []);
    rmSync(join(paths.skills, 'vibe-learn', 'references', 'learning-paths.md'));
    assert.match(checkBundle(paths, shipped, []).join(), /skills\/vibe-learn\/references: out of date/);
  });

  test('entries on no learning path ship too', () => {
    const onPath = entry('retry.md', { term: 'retry', slug: 'retry', example_prompt: 'Retry the call.' });
    const offPath = entry(FILE);
    assert.deepEqual(sortEntries([onPath, offPath]).map((e) => e.concept.slug), ['retry-storm', 'retry']);
  });

  test('learning-path collections ship core first, then by track and step; other collections do not ship', () => {
    const a = entry('retry.md', { term: 'retry', slug: 'retry', example_prompt: 'Retry the call.' });
    const b = entry(FILE);
    const sets = [pathSet({ slug: 'web-first', path: { track: 'web', step: 1 } }), pathSet({ slug: 'second', path: { track: 'core', step: 2 } }), pathSet({ slug: 'first', path: { track: 'core', step: 1 } }), collectionFile({ slug: 'extra', terms: ['retry', 'retry-storm'] })];
    assert.deepEqual(selectCollections(sets, [a, b]).map((c) => c.slug), ['first', 'second', 'web-first']);
  });

  test('the index is one short searchable line per concept with aliases and vague phrases', () => {
    const index = renderIndex([entry(FILE, { aliases: ['thundering herd'], vague_phrases: ['everyone retries at once'] })]);
    assert.match(index, /^- \*\*retry storm\*\* \| aka: thundering herd \| said: everyone retries at once \| Many clients .* → dictionary\/retry-storm\.md$/m);
    assert.doesNotMatch(index, /intermediate|backend-database/);
  });

  test('llms.txt lists a multi-field entry under each of its fields with site URLs', () => {
    const txt = renderLlmsTxt([entry(FILE, { fields: ['backend-database', 'deploy-ops'] })], [pathSet({ slug: 'core-first' }).collection]);
    assert.match(txt, /## backend-database\n\n- \[retry storm\]\(https:\/\/vibe-words\.com\/vocabulary\/all\/retry-storm\)/);
    assert.match(txt, /## deploy-ops\n\n- \[retry storm\]\(https:\/\/vibe-words\.com\/vocabulary\/all\/retry-storm\)/);
    assert.match(txt, /## Collections\n\n- \[.*\]\(https:\/\/vibe-words\.com\/collections\/core-first\)/);
  });

  test('collections drop terms that have no entry, and drop collections left too small', () => {
    const retry = entry('retry.md', { term: 'retry', slug: 'retry', example_prompt: 'Retry the call.' });
    assert.deepEqual(selectCollections([pathSet()], [retry]), []);
    assert.deepEqual(selectCollections([pathSet()], [retry, entry(FILE)])[0]?.terms, ['retry', 'retry-storm']);
  });
});

describe('vw eval grader', () => {
  test('detects an answer in the user\'s script', () => {
    assert.equal(inUserLanguage('Nghĩa: một thao tác cho cùng kết quả dù chạy bao nhiêu lần. Giải thích dễ hiểu: bấm nút thang máy năm lần vẫn chỉ gọi một thang. Vì sao cần nó: mạng lỗi thì phải gửi lại, nguồn gốc tên gọi từ tiếng Latin.', 'vi'), true);
    assert.equal(inUserLanguage('The term is coyote time. It is a short grace period after leaving a ledge.', 'vi'), false);
    assert.equal(inUserLanguage('anything', 'pt'), undefined);
  });

  test('matches the expected term case-insensitively', () => {
    assert.equal(hitsExpected('Use **Exponential Backoff** with jitter', ['exponential backoff']), true);
    assert.equal(hitsExpected('retry a few times', ['exponential backoff']), false);
  });

  test('scores multi-turn vibe-coach replies for recall, quiet turns, and max one tip', () => {
    const withOneTip = 'Done.\n\n---\n\n> Tip: "page jumps when images load" → **layout shift**.';
    const withTwoTips = 'Done.\n\n> Tip: one\n\n> Tip: two';
    const quiet = 'Tests passed (40/40). Here is the diff.';
    assert.equal(countTips(withOneTip), 1);
    assert.equal(countTips(withTwoTips), 2);
    assert.equal(scoreCoachTurn(withOneTip, { input: 'x', expectTip: true, expectTerms: ['layout shift'] }).pass, true);
    assert.equal(scoreCoachTurn(withTwoTips, { input: 'x', expectTip: true }).pass, false);
    assert.equal(scoreCoachTurn(quiet, { input: 'x', expectTip: false }).pass, true);
    assert.equal(scoreCoachTurn(withOneTip, { input: 'x', expectTip: false }).pass, false);
  });

  test('parses blinded pairwise judge verdicts and maps A/B back to skill/baseline', () => {
    const raw = '```json\n{"winner":"B","reason":"More concrete prompt and stays in Vietnamese."}\n```';
    assert.deepEqual(parseJudgeResult(raw, true), { winner: 'baseline', reason: 'More concrete prompt and stays in Vietnamese.' });
    assert.deepEqual(parseJudgeResult(raw, false), { winner: 'skill', reason: 'More concrete prompt and stays in Vietnamese.' });
    assert.deepEqual(parseJudgeResult('{"winner":"tie","reason":"Equal quality."}', true), { winner: 'tie', reason: 'Equal quality.' });
    assert.equal(parseJudgeResult('not json', true), undefined);
  });
});

describe('english-only prose', () => {
  test('flags a Vietnamese example in a skill', () => {
    assert.deepEqual(findNonEnglish('## Example\n\nUser: `/word cái vụ gọi lại mà không bị trừ tiền 2 lần`'), [3]);
  });

  test('allows English with IPA and arrows', () => {
    assert.deepEqual(findNonEnglish('ipa: /ˌaɪdəmˈpoʊtənt/ → see "café" and naïve'), []);
  });

  test('the repo prose is English', () => {
    assert.deepEqual(checkEnglishProse(root), []);
  });
});

function collectionFile(overrides: Overrides = {}, intro = 'Why these belong together.'): CollectionFile {
  const fields: Overrides = {
    title: 'Retries',
    slug: 'retries',
    summary: 'Retrying without harm.',
    level: 'intermediate',
    terms: ['retry-storm', 'retry'],
    updated: '2026-12-15',
    ...overrides,
  };
  const parsed = parseCollection('retries.md', `---\n${yamlOf(fields)}\n---\n${intro}\n`);
  assert.ok('collection' in parsed, `collection fixture should parse: ${JSON.stringify(parsed)}`);
  return parsed;
}

describe('collections', () => {
  test('two collections cannot share a step in the same track', () => {
    const real = loadDictionary(join(root, 'dictionary')).entries;
    const terms = real.slice(0, 2).map((e) => e.concept.slug);
    const problems = checkCollections([collectionFile({ slug: 'a', terms, path: { track: 'game', step: 3 } }), collectionFile({ slug: 'b', terms, path: { track: 'game', step: 3 } }), collectionFile({ slug: 'c', terms, path: { track: 'web', step: 3 } })], real);
    assert.deepEqual(problems.map((p) => p.message).filter((m) => m.includes('step')), ['game step 3 is already used by "a"; each step in a track needs its own number']);
  });

  const entries = () => [entry(FILE), entry('retry.md', { term: 'retry', slug: 'retry', example_prompt: 'Retry the call.' })];

  test('accepts a complete collection', () => {
    assert.deepEqual(checkCollections([collectionFile()], entries()), []);
  });

  test('one entry can sit in several collections', () => {
    const other = collectionFile({ slug: 'outages', title: 'Outages', terms: ['retry-storm', 'retry'] });
    const fixed = { ...other, file: 'outages.md' };
    assert.deepEqual(checkCollections([collectionFile(), fixed], entries()), []);
  });

  test('terms must exist and appear once', () => {
    const messages = checkCollections([collectionFile({ terms: ['retry', 'retry', 'thundering-herd'] })], entries()).map((p) => p.message).join('\n');
    assert.match(messages, /same entry twice/);
    assert.match(messages, /missing entry "thundering-herd"/);
  });

  test('a collection explains its order', () => {
    assert.match(checkCollections([collectionFile({}, '')], entries()).map((p) => p.message).join('\n'), /add a short intro/);
  });

  test('a collection is small enough to learn in one sitting', () => {
    const parsed = parseCollection('big.md', `---\n${yamlOf({ title: 'Big', slug: 'big', summary: 's', level: 'beginner', terms: Array.from({ length: 13 }, (_, i) => `t${i}`), updated: '2026-12-15' })}\n---\nx`);
    assert.ok('problems' in parsed && /terms/.test(parsed.problems[0]!.message));
  });

  test('the real collections pass every check', () => {
    const { collections, problems } = loadCollections(join(root, 'collections'));
    assert.deepEqual(problems, []);
    assert.deepEqual(checkCollections(collections, loadDictionary(join(root, 'dictionary')).entries), []);
  });
});

describe('patterns', () => {
  const entries = () => [entry(FILE), entry('retry.md', { term: 'retry', slug: 'retry', example_prompt: 'Retry the call.' })];
  const collections = () => [collectionFile()];

  test('parses groups, metadata, and 4-part sentences', () => {
    const md = `# Prompt patterns\n\n## Ask nicely\ncollection: retries\nnote: Keep it concise.\n\n### Add jitter to retries.\n- meaning: Randomize wait times between retries.\n- when: Clients hammer the server at once.\n- ai_does: Adds randomized backoff instead of fixed delays.\n- words: [retry, retry-storm]\n`;
    const { groups, problems } = parsePatterns('prompt-patterns.md', md);
    assert.deepEqual(problems, []);
    assert.equal(groups.length, 1);
    assert.equal(groups[0]!.id, 'ask-nicely');
    assert.equal(groups[0]!.collection, 'retries');
    assert.equal(groups[0]!.note, 'Keep it concise.');
    assert.deepEqual(groups[0]!.rows[0], {
      say: 'Add jitter to retries.',
      meaning: 'Randomize wait times between retries.',
      when: 'Clients hammer the server at once.',
      aiDoes: 'Adds randomized backoff instead of fixed delays.',
      words: ['retry', 'retry-storm'],
    });
    assert.deepEqual(checkPatterns('prompt-patterns.md', groups, entries(), collections()), []);
  });

  test('rejects missing when, duplicate sentences, unknown fields, and broken links', () => {
    const md = `## Group A\n\n### First sentence.\n- unknown: x\n\n### Second sentence.\n- when: Valid when.\n- words: [missing-slug, retry, retry]\n\n### First sentence.\n- when: Duplicate.\n`;
    const { groups, problems } = parsePatterns('prompt-patterns.md', md);
    const msgs = [...problems, ...checkPatterns('prompt-patterns.md', groups, entries(), collections())].map((p) => p.message).join('\n');
    assert.match(msgs, /unknown sentence field "unknown"/);
    assert.match(msgs, /missing "- when:"/);
    assert.match(msgs, /duplicate sentence "First sentence\."/);
    assert.match(msgs, /missing entry "missing-slug"/);
    assert.match(msgs, /lists word "retry" twice/);
  });

  test('rejects missing collection link on a group', () => {
    const md = `## Group B\ncollection: missing-set\n\n### Retry safely.\n- when: Requests fail.\n`;
    const { groups, problems } = parsePatterns('prompt-patterns.md', md);
    assert.deepEqual(problems, []);
    assert.match(checkPatterns('prompt-patterns.md', groups, entries(), collections()).map((p) => p.message).join('\n'), /missing collection "missing-set"/);
  });

  test('the real prompt-patterns file passes every check', () => {
    const { groups, problems } = loadPatterns(join(root, 'patterns', 'prompt-patterns.md'));
    assert.deepEqual(problems, []);
    const dict = loadDictionary(join(root, 'dictionary')).entries;
    const cols = loadCollections(join(root, 'collections')).collections;
    assert.deepEqual(checkPatterns('prompt-patterns.md', groups, dict, cols), []);
  });
});
