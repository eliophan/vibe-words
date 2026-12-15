---
term: "poke holes in this"
slug: poke-holes-in-this
aliases: ["poke holes in my plan", "find the holes in this"]
fields: [vibe-coding, ai-agents]
topics: [prompt-phrases, prompting, critical-thinking]
level: beginner
short_definition: "An informal prompt phrase asking an AI to look for flaws, missing cases, or weak reasoning in a plan or design."
example_prompt: "Poke holes in this caching design: show me where stale data, race conditions, or failure cases could break it."
vague_phrases:
  - "find flaws in my plan"
  - "show me where my idea breaks down"
  - "check what is weak about this design"
ai_mistake: "When asked 'does this look good?', an AI praises the overall structure and skips the edge cases that break it."
related: [push-back, devils-advocate, pre-mortem, sycophancy]
sources:
  - title: "Wiktionary: poke holes in"
    url: "https://en.wiktionary.org/wiki/poke_holes_in"
    supports: "Informal idiomatic verb definition: to criticize someone by finding flaws or weaknesses in their work, or to show something is not correct."
updated: 2026-12-16
---

## Explanation
Asking an AI to "poke holes in this" invites it to look specifically for cracks, missing steps, or scenarios where your plan or code breaks down. It is like testing a tent's seams with your finger before a storm instead of admiring how nice it looks on a sunny afternoon. The phrase signals that you want defects found, not approval.

## Why it exists
Open-ended questions such as "what do you think?" often trigger polite validation from AI models, which summarize your plan back to you with minor tweaks. Asking directly for holes shifts the model's goal from approving your draft to breaking its weakest assumptions.

## Where the name comes from
The idiom draws on testing a thin surface or argument by poking at weak points until holes appear where it fails to hold up.

## When prompting AI
Follow "poke holes in this" with the areas most likely to fail—such as concurrency, permissions, missing inputs, or migration order—and ask for concrete failure scenarios rather than vague warnings.
