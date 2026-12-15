---
term: WIP
slug: wip
aliases: [work in progress]
fields: [dev-slang, deploy-ops]
topics: [code-review, working-style]
level: beginner
short_definition: Label showing that a branch, commit, or pull request is unfinished and not ready to merge yet.
example_prompt: "Save my current half-finished refactor in src/search.ts as a WIP draft plan: list what already works, what is still broken, and the next 3 steps."
vague_phrases:
  - still working on this
  - not ready to merge yet
  - half-finished draft PR
ai_mistake: Treating a WIP draft as final code, an AI may review missing tests or unfinished stubs as bugs instead of focusing on the early design feedback you asked for.
related: [ptal, lgtm, ship-it]
english_example: "I opened a WIP pull request so you can check the API shape before I write the tests."
sources:
  - title: "Wiktionary: WIP"
    url: "https://en.wiktionary.org/wiki/WIP"
    supports: "initialism of 'work in progress' and 'work in process'"
status: reviewed
updated: 2026-12-15
---

## Explanation
WIP stands for "Work In Progress." Developers put `[WIP]` in a pull request title or commit message to warn teammates that the code is incomplete.
Think of a painter putting wet-paint tape around a wall: you can look at the color from the doorway, but do not lean on it yet.
It lets you share early work for direction without anyone accidentally merging it.

## Why it exists
Waiting until a feature is 100% finished to show teammates risks discovering a wrong design after days of work.
Sharing unfinished code solves that, but creates a new risk: reviewers waste time reporting obvious missing pieces, or someone merges broken code by mistake.
Marking work as WIP sets clear expectations so people review the overall direction rather than finished polish.

## Where the name comes from
WIP is an initialism of 'work in progress', and sometimes of 'work in process'. The cited source does not say when software teams started using it.

## Example
A pull request titled `WIP: Add OAuth login flow` with a note: "Only the callback route is wired up; looking for feedback on the session table schema."

## When prompting AI
Tell the AI when a file or diff is WIP and state what kind of help you want right now, such as "this is WIP—ignore missing tests and check only the data model in schema.ts."
Otherwise the AI will spend half its answer pointing out unfinished parts you already know about.
