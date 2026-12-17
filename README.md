# vibe-words

An open dictionary of the precise English words people need when working with AI, plus skills that teach you to use them. Each entry explains the term plainly, why the idea exists, where the name comes from, and how naming it changes what an AI does.

Read it at [vibe-words.com](https://vibe-words.com).

## Install the skills

```sh
npx skills@latest add eliophan/vibe-words
```

Add `--skill vibe-word` (or another name) to install one skill. `vibe-word` carries the full dictionary; `vibe-learn` also carries `learning-paths.md`; the other skills carry the searchable `index.md` (with aliases and common vague phrases) and read full entries from `vibe-word` when installed together.

| Skill | Use it to |
| --- | --- |
| `vibe-word` | Look up a term, or describe a thing and get its name, explained in your own language. |
| `vibe-fix-prompt` | Rewrite a vague prompt, in any language, into a precise English one. |
| `vibe-explain` | Re-explain a jargon-heavy AI answer in plain words. |
| `vibe-describe` | Turn "it looks off" into specific design requests. |
| `vibe-brief` | Turn a feature idea into a short brief before any code is written. |
| `vibe-bug-report` | Write a bug report an AI can fix from instead of guessing. |
| `vibe-coach` | Get at most one wording tip per answer while you work. |
| `vibe-learn` | Study the words as short lessons with practice and a quiz, or get a roadmap toward a field or a job. |

Start with Core if you want to get better at directing a coding agent: set up a task, give it context and acceptance criteria, then check the diff and test results. The field tracks add vocabulary for the kind of project you're building. See [learner setup](docs/setup.md).

## Layout

- `dictionary/<slug>.md` holds one concept per file, in a flat folder. It is the source of truth. Each entry lists its `fields` and `topics` in frontmatter, so one term can belong to many.
- `collections/<slug>.md` holds curated learning sets: an ordered list of terms with a short intro.
- `patterns/prompt-patterns.md` holds the prompt sentences shown on the site.
- `skills/<name>/SKILL.md` holds the authored skills.
- `skills/<name>/references/` holds the generated index and dictionary bundle, created by `npm run build` and committed. Skills search `references/index.md` instead of reading it whole. `vibe-word` ships the full `dictionary/` and `learning-paths.md`, `vibe-learn` ships `learning-paths.md`, and the other skills ship `index.md` alone and read full entries from `../vibe-word/references/dictionary/`.
- `site/` holds the Astro website. It reads `dictionary/` directly and also serves `llms.txt` and `llms-full.txt` for tools without skills.
- `evals/cases.json` holds test prompts in several languages.
- `tools/` holds the `vw` command line, written in TypeScript and run directly by Node.

## Commands

Use Node 22.18 or later (see `.nvmrc`). Run `npm ci` first.

| Command | What it does |
| --- | --- |
| `npm run check` | Validate every entry, collection and skill, the links between them, and that `skills/*/references/` is up to date. |
| `npm test` | Run the tool tests. |
| `npm run typecheck` | Type-check the tools. |
| `npm run sources` | Open every source URL and report dead links. |
| `npm run stats` | Show the learning path per track and how many entries are on no path. |
| `npm run build` | Write every entry into each skill's `references/`. Run it after changing an entry, and commit the result. |
| `npm run try` | Install all eight skills into `.claude/skills/` inside this repo, for testing changes. |
| `npm run eval` | Run every case in `evals/cases.json` through `claude -p`, once with the skills and once without. Results go to `evals/runs/`. Add `-- --model haiku` or `-- --only id1,id2`. |

`check` and `sources` accept `-- --files slug1,slug2` to report only on those entries and collections, which lets several writers work in parallel.

To write an entry, read [docs/authoring.md](docs/authoring.md) first.

## Website

```sh
npm ci
npm ci --prefix site
npm run dev --prefix site
```

`npm run check --prefix site` type-checks the site and `npm run build --prefix site` builds it into `site/dist/`. Every push to `main` deploys vibe-words.com through Vercel, using the settings in `vercel.json`.

## License

The code and the skill instructions are under the MIT license in [LICENSE](LICENSE). The dictionary content (`dictionary/`, `collections/`, `patterns/` and the copies in `skills/*/references/`) is under CC BY 4.0, in [LICENSE-CONTENT](LICENSE-CONTENT).
