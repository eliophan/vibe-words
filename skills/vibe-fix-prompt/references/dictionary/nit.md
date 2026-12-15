---
term: nit
slug: nit
aliases: [nitpick, nitpicking]
fields: [dev-slang, deploy-ops]
topics: [code-review]
level: beginner
short_definition: A minor, non-blocking code-review comment about style, naming, or polish rather than correctness.
example_prompt: "Review src/parser.ts and separate blocking bugs from nits. Prefix every optional style comment with 'Nit:' so I can fix blockers first."
vague_phrases:
  - small optional comment
  - tiny style suggestion
  - minor detail that doesn't block merge
ai_mistake: When asked to review code, an AI mixes tiny formatting preferences with real bugs in one flat list, making it hard to tell what must be fixed before merging.
related: [lgtm, ptal, bikeshedding]
english_example: "Nit: rename `d` to `durationMs` so the unit is clear—feel free to merge either way."
sources:
  - title: "Google Engineering Practices: How to write code review comments"
    url: "https://google.github.io/eng-practices/review/reviewer/comments.html"
    supports: "use of the 'Nit:' label in code review for minor, low-impact feedback"
  - title: "Google Engineering Practices: The Standard of Code Review"
    url: "https://google.github.io/eng-practices/review/reviewer/standard.html"
    supports: "'Nit:' marks polish the author may ignore"
  - title: "Wiktionary: nitpick"
    url: "https://en.wiktionary.org/wiki/nitpick"
    supports: "etymology of nit + pick from removing tiny louse eggs by hand"
  - title: "Wiktionary: nit"
    url: "https://en.wiktionary.org/wiki/nit"
    supports: "nit as a minor shortcoming"
status: reviewed
updated: 2026-12-15
---

## Explanation
A nit is a tiny suggestion in a code review—like a typo in a comment, a slightly clearer variable name, or extra blank lines—that should not block the change from merging.
Think of telling a friend they have a loose thread on their jacket before a talk: helpful to mention, but not a reason to cancel the talk.
Reviewers often write `Nit:` at the start of a comment so the author knows it is low priority.

## Why it exists
In written code reviews, every comment looks equally serious because tone of voice is missing.
Without a label for minor feedback, authors either waste hours debating tiny style points or feel attacked by a long list of small remarks.
Marking a comment as a nit separates "this will break production" from "this would be slightly nicer," keeping reviews fast and friendly.

## Where the name comes from
A 'nit' is the egg of a louse. Nitpicking first meant picking these tiny eggs out of hair by hand, so it came to mean fussing over tiny details. In informal English, 'nit' also means a minor shortcoming, the object of a nitpick. Google's engineering practices tell reviewers to prefix such comments with 'Nit:' so the author knows it is a point of polish they could choose to ignore.

## Example
```text
Nit: we already have a `formatDate` helper in `src/utils/date.ts`. Fine to leave as-is or swap in a follow-up.
```

## When prompting AI
Tell the AI to group review feedback into "Blockers" and "Nits," or say "skip nits and report only logic bugs or security flaws."
That keeps AI reviews focused when you are in a hurry to merge.
