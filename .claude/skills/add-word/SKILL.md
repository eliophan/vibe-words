---
name: add-word
description: Add a new entry to the vibe-words dictionary, or a missing alias or vague phrase to an existing one, from a term, a vague phrase, or a "Suggest a word" issue. Use when asked to add, write, or suggest a word, or to turn a "not in vibe-words yet" miss into an entry.
---

# add-word

Maintainer skill for this repository. It writes `dictionary/` and never ships to learners.

## Steps

1. Name the concept. From a vague phrase, find the English term people in the field use for it. Done when you can state the term in one line.
2. Check the dictionary first. Grep `skills/vibe-word/references/index.md` for the term, its aliases, and the vague phrase. If an entry already covers the idea, add the missing alias or `vague_phrases` line to that entry instead and skip to step 6.
3. Read `docs/authoring.md` in full. It is the rulebook; this skill only orders the work.
4. Open the sources. Fetch each page and note the exact sentence that backs each claim. A claim with no backing sentence is cut. Never name a coiner or a date that a page you read does not state.
5. Write `dictionary/<slug>.md` per `docs/authoring.md`. Add every `confused_with` on both entries. Add the term to a collection when it fits that collection's story.
6. Verify: `npm run check -- --files <slug>`, `npm run sources -- --files <slug>`, then `npm run build`, `npm run check`, and `npm test`. Done when all pass.
7. Report the term, its definition, and the source sentence behind each section. When the request came from an issue, reply on it with the entry path.
