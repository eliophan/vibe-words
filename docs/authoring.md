# Writing a vibe-words entry

Read this before writing or reviewing any entry. Every agent that drafts entries reads this same file.

## What vibe-words is

A learning dictionary for vibe coders: people who build software by prompting AI. It is not a full dictionary of any field.
A word belongs on the learning path only if a vibe coder would put it in a prompt to get a better result from an AI, and would not know it yet.

## The learning path

- Everyone starts with `core`. Learners give the AI context, define the change and permissions, check the patch, debug with evidence, then learn to work with agent tools, protect boundaries, and save their work.
- Then each learner takes the track for what they build: `web`, `backend`, `app`, `game`, `ai-image-video`, `ai-writing-marketing`, `ai-data-analysis`.
- A track is a few collections with `path: { track: <track>, step: <n> }`. The learning path decides what the site teaches in order. The skills bundle every eligible entry, on a path or not.
- Entries outside the path stay in `dictionary/` as reference. Move one onto the path by adding it to a path collection, not by copying it.
- Keep the optional field tracks small, around 14 to 30 words. In Core, include a word when it helps the learner complete a step of the coding workflow.

## One file, one concept

- Every entry lives at `dictionary/<slug>.md`. The folder is flat. Classification lives in frontmatter, never in the path, so reclassifying a term never moves a file or breaks a link.
- A file describes one idea, not one spelling.
- Other names for the same idea go in `aliases`. Names people should stop using go in `avoid`.
- `fields` lists every field where people meet this idea, most common first. `topics` lists the small themes it belongs to, such as `retries` or `concurrency`. Add as many as are true.
- The same meaning used in many fields is **one** file with several `fields`. `idempotent` in payments and in job queues is one idea.
- A word with different meanings is **several** files. Give each a slug suffix (`token-llm.md`, `access-token.md`) and a short `sense`, such as `sense: language models` and `sense: authentication`. `vw check` rejects two entries that share a word without distinct senses.
- `related` and `confused_with` may only point to entries that exist. `confused_with` must appear on both entries, each with one sentence saying how the two differ.

## Collections

A collection is a curated learning set at `collections/<slug>.md`: a title, a one-line summary, a level, and `terms`, an ordered list of 2 to 12 entry slugs. Below the frontmatter, a short intro says why these terms belong together and why in this order.

- Order matters. Each term should prepare the reader for the next one.
- One entry can appear in many collections.
- Topics are tags anyone can add. Collections are hand-picked paths. Make a collection when a set of terms tells a story worth learning in one sitting, the way a designer learns typography words together.
- `npm run stats` reports the number of terms on each track and the number of reference entries.

## The reader

A developer who uses AI every day and whose first language is not English. They know programming. They do not know this word yet.
Write in plain English, with short sentences and common words. The skills translate the entry into the reader's language, so clear English translates well and clever English does not.

## Frontmatter

- `short_definition`: one sentence, at most 25 words. Do not use the term to define itself.
- `example_prompt`: a prompt someone could paste into an AI today. It must contain the term or an alias. Be concrete: name files, numbers and the condition that shows the work is done.
- `vague_phrases`: two or three things people actually type when they do not know the term. `vibe-fix-prompt`, `vibe-describe` and `vibe-coach` match against these.
- `ai_mistake`: what an AI does wrong when the term is missing. Make it specific and plausible.
- `sources`: real pages you opened. Add `supports:` to say which claim each one backs. Run `npm run sources` to confirm every URL answers.
- `ipa`: only if you checked it. Otherwise leave it out or set `verified: false`.
- `status: draft` until a different reviewer has checked the entry against its sources.

## Body sections, in this order

1. `## Explanation`. What it means, in 2 to 5 sentences, with one everyday comparison (an elevator button, a desk, a smoke alarm).
2. `## Why it exists`. The root problem. What goes wrong in the world without this idea, and why that problem appears at all. Go one level deeper than the symptom. "Tests fail randomly" is a symptom. "The test depends on timing it does not control" is the cause.
3. `## Where the name comes from`. Where the word itself comes from: its parts, who coined it and when, or the image it borrows. Every fact here needs a source in `sources`. If no source explains the name, describe the plain meaning of its parts and say that the history is not documented. Never invent a coiner or a date.
4. `## Example`. Optional. Short code or a concrete scenario.
5. `## When prompting AI`. How saying this word changes what an AI does, and what to add next to it (numbers, names, constraints).

## Done means

- `npm run check` passes.
- `npm run sources` passes.
- After promoting or editing a reviewed entry, `npm run build` has rewritten `skills/*/references/` and the result is committed. `npm run check` fails until it is.
- A different model or person has read the sources and agrees with the definition, the root cause and the origin. Only then is the entry promoted from `draft` to `reviewed`. Elio spot-checks before `verified`.

## Common review failures

The pilot review sent back all 12 first drafts. These were the repeated faults:

- The definition overclaims: "always", "forever", "only", or one subtype presented as the whole idea.
- The origin states a coiner, date or image that no listed source supports, or calls a later use "the first".
- `## Why it exists` names a symptom, or names one cause as the only cause.
- `## Explanation` has no everyday comparison.
- The example or example prompt has a bug of its own, such as a check-then-write that still races.
- A source is listed but its `supports:` line claims more than the page says.
