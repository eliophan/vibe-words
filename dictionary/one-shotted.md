---
term: one-shotted
slug: one-shotted
aliases: [one-shot]
fields: [dev-slang, vibe-coding, ai-agents]
topics: [ai-coding, prompting]
level: beginner
short_definition: Slang for an AI completing a whole coding task or fix cleanly on the very first prompt without follow-up corrections.
example_prompt: "Give me a tight spec with exact file paths and acceptance criteria so the coding agent can one-shot the CSV export feature without five rounds of fixes."
vague_phrases:
  - the AI got it right on the first try
  - finished the whole feature in a single prompt
  - worked on the first attempt with no follow-up fixes
ai_mistake: Trying to make an AI one-shot a huge, vague feature without specs or tests often produces sprawling, half-wired code that takes longer to debug than small steps.
related: [vibe-coding, few-shot-prompting, specification, acceptance-criteria]
english_example: "Once I pasted the schema and failing test, the agent one-shotted the migration."
sources:
  - title: "Wiktionary: one-shot"
    url: "https://en.wiktionary.org/wiki/one-shot"
    supports: "documents 'one-shot' as slang/colloquial usage for accomplishing or defeating something in a single attempt or hit"
status: draft
updated: 2026-12-15
---

## Explanation
When developers say an AI "one-shotted" a task, they mean it built the feature or fixed the bug cleanly on the very first prompt, with no back-and-forth debugging turns. Think of sinking a basketball shot on the first throw without needing a rebound. People also use it informally to brag about a strong model or a well-written prompt.

## Why it exists
Most AI coding sessions take several turns of clarifying requirements, fixing errors, and adjusting edge cases. Having a slang word for a clean first-try win makes it easy to describe when a prompt had enough context—or when a model was strong enough—to skip that loop. (Note: in technical prompt papers, "one-shot prompting" means giving one example inside the prompt, which is a different meaning.)

## Where the name comes from
"One-shot" comes from completing something in a single attempt, popularized in video games for defeating a target with one hit. Wiktionary records the single-attempt sense; AI coding communities adopted "one-shotted" as a past-tense verb for single-prompt wins.

## When prompting AI
If you want an AI to one-shot a task, front-load the exact file paths, types, constraints, and verification command in your first prompt—and keep the task small enough to verify cleanly in one diff.
