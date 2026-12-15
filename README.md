# vibe-words

An open dictionary of the precise English words people need when working with AI, plus skills that teach you to use them. Each entry explains the term plainly, why the idea exists, where the name comes from, and how naming it changes what an AI does.

Status: private, Phase 1 pilot. See `PLAN.md` and `docs/BUILD-CORE.md`.

## Layout

- `dictionary/<slug>.md` holds one concept per file, in a flat folder. It is the source of truth. Each entry lists its `fields` and `topics` in frontmatter, so one term can belong to many.
- `collections/<slug>.md` holds curated learning sets: an ordered list of terms with a short intro. One term can be in many collections.
- `skills/` holds the authored skills (`word`, `fix-prompt`).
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
| `npm run try` | Install the skills, drafts included, into `.claude/skills/` so you can run `/word` and `/fix-prompt` in Claude Code inside this repo. |
| `npm run eval` | Run every case in `evals/cases.json` through `claude -p`, once with the skills and once without. Results go to `evals/runs/`. Add `-- --model haiku` or `-- --only id1,id2`. |

`check` and `sources` accept `-- --files slug1,slug2` to report only on those entries and collections, which lets several writers work in parallel.

To write an entry, read `docs/authoring.md` first.
