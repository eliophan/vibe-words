# vibe-words

An open dictionary of the precise English words people need when working with AI, plus skills that teach you to use them. Each entry explains the term plainly, why the idea exists, where the name comes from, and how naming it changes what an AI does.

Start with Core if you want to get better at directing a coding agent. Set up a task, give it context and acceptance criteria, then check the diff and test results. The field tracks provide vocabulary for the kind of project you're building.

Status: private pilot. See [learner setup](docs/setup.md) and [the project build notes](docs/BUILD-CORE.md).

## Website preview

Run these commands from the repository root. The site requires Node.js 22.23.4 or later.

```sh
npm ci
npm ci --prefix site
npm run dev --prefix site
```

Open the local URL printed by Astro. The preview reads 13 reviewed Core terms from `dictionary/` and includes examples for Setup and Coaching. The reusable shadcn/ui components live in `site/src/components/ui/`.

Run `npm run check --prefix site` to type-check the site and `npm run build --prefix site` to build it into `site/dist/`.

## Layout

- `dictionary/<slug>.md` holds one concept per file, in a flat folder. It is the source of truth. Each entry lists its `fields` and `topics` in frontmatter, so one term can belong to many.
- `collections/<slug>.md` holds curated learning sets: an ordered list of terms with a short intro. One term can be in many collections.
- `skills/` holds the authored skills (`vibe-fix-prompt`, `vibe-word`, `vibe-explain`, `vibe-describe`, `vibe-brief`, `vibe-bug-report`, `vibe-coach`).
- `dist/skills/` holds installable skills with the verified dictionary bundled. It is generated.
- `fallback/` holds `llms.txt` and `llms-full.txt` for tools without skills. It is generated.
- `seed/` holds the 301-term Vietnamese notebook that seeds the term list.
- `evals/cases.json` holds test prompts in several languages.
- `tools/` holds the `vw` command line, written in TypeScript and run directly by Node 22.18 or later.

## Commands

| Command | What it does |
| --- | --- |
| `npm run check` | Validate every entry, the links between entries, and the skill frontmatter. |
| `npm test` | Run the tool tests. |
| `npm run typecheck` | Type-check the tools. |
| `npm run sources` | Open every source URL and report dead links. |
| `npm run stats` | Show the learning path per track (sets, words, reviewed) and how many entries are reference only. |
| `npm run build` | Regenerate `dist/` and `fallback/` from verified entries on the learning path. |
| `npm run build -- --drafts --reference` | Preview the complete authored dictionary in `.cache/reference-drafts/`. |
| `npm run try` | Install all four skills with the learning path, including drafts, into `.claude/skills/` inside this repo. |
| `npm run eval` | Run every case in `evals/cases.json` through `claude -p`, once with the skills and once without. Results go to `evals/runs/`. Add `-- --model haiku` or `-- --only id1,id2`. |

`check` and `sources` accept `-- --files slug1,slug2` to report only on those entries and collections, which lets several writers work in parallel.

To write an entry, read `docs/authoring.md` first.
