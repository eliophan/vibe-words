# vibe-words

A dictionary of precise English words for working with AI, shipped as Markdown entries, eight skills and a website. Commands and folder layout are in `README.md`.

## Entries

- Before writing or editing an entry, read `docs/authoring.md`.
- To add a word or a missing vague phrase, follow `.claude/skills/add-word/SKILL.md`.
- Every claim in an entry rests on a source you opened and read. Cite only those sources, and write only what they support. When no real source supports a claim, cut the claim.
- Entries carry no review status. Write the body for the reader, without notes about sources or your own research.
- Prose in the repository is English. Other languages belong only in `evals/cases.json` and test fixtures; `npm run check` enforces this.

## Generated files

`skills/*/references/` is generated. Change `dictionary/`, `collections/` or `tools/build.ts`, then run `npm run build` and commit the result; `npm run check` fails while the bundle is out of date.

## Website

The site is open essay prose: every section visible on load, no auto-animation, no cards, no blue. Keep the Newsreader serif, the strike-through and the amber highlighter.

## Done means

`npm run check`, `npm test`, `npm run typecheck`, `npx tsc -p site --noEmit` and `npm run build --prefix site` all pass.

Every push to `main` deploys vibe-words.com, and the repository is public.

## Agent skills

### Issue tracker

Use GitHub Issues for eliophan/vibe-words. See [issue tracker](docs/agents/issue-tracker.md).

### Triage labels

Use the five standard triage labels. See [triage labels](docs/agents/triage-labels.md).

### Domain docs

This repo uses a single shared glossary and ADR directory. See [domain docs](docs/agents/domain.md).
