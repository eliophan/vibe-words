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
    supports: "records one-shot as 'needing only a single attempt', with one-shotted as a past-tense form of the verb"
  - title: "Appsilon: Advanced Patterns for Cost- and Time-Efficient Coding Agent Usage"
    url: "https://www.appsilon.com/post/advanced-patterns-for-cost-and-time-efficient-development-with-copilot-claude-code-or-codex"
    supports: "uses 'one-shotting' and 'the one-shotted solution' for a coding agent finishing a task in a single prompt, and warns that it is rarely effective"
status: reviewed
updated: 2026-12-15
---

## Explanation
When developers say an AI "one-shotted" a task, they mean it built the feature or fixed the bug cleanly on the very first prompt, with no back-and-forth debugging turns. Think of sinking a basketball shot on the first throw without needing a rebound. People also use it to praise a strong model or a well-written prompt. Practitioners warn that one-shotting big tasks is rarely the most effective way to work.

## Why it exists
Most AI coding sessions take several turns of clarifying requirements, fixing errors, and adjusting edge cases. Having a slang word for a clean first-try win makes it easy to describe when a prompt had enough context—or when a model was strong enough—to skip that loop. (Note: in technical prompt papers, "one-shot prompting" means giving one example inside the prompt, which is a different meaning.)

## Where the name comes from
"One-shot" means done in a single attempt or a single shot. Wiktionary records this sense and also a video game sense, a player who dies from one hit. AI coding writers use "one-shot" as a verb for finishing a task in one prompt. Who first used it this way is not documented in the cited sources.

## When prompting AI
If you want an AI to one-shot a task, front-load the exact file paths, types, constraints, and verification command in your first prompt—and keep the task small enough to verify cleanly in one diff.
