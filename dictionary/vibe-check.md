---
term: vibe check
slug: vibe-check
aliases: [vibe-check]
fields: [dev-slang, vibe-coding, ai-agents]
topics: [evaluation, communication]
level: beginner
short_definition: A quick, informal human gut-check of whether a product, UI, or AI output feels right overall rather than running formal metrics.
example_prompt: "Run a quick vibe check on the landing page copy in src/pages/index.astro: flag any sentence that sounds robotic, overly salesy, or off-brand."
vague_phrases:
  - check if the overall feel looks right
  - quick gut-check on whether this fits the tone
  - does this pass a quick look-and-feel test
ai_mistake: Relying only on a quick vibe check with an AI can hide edge-case bugs or regressions that only automated tests or evals would catch.
related: [vibe-coding, eval-llm, smoke-test]
english_example: "The new model passed our vibe check on three prompts, so next we will run the full eval suite."
sources:
  - title: "Wiktionary: vibe check"
    url: "https://en.wiktionary.org/wiki/vibe_check"
    supports: "defines vibe check as an impromptu check of mood, energy, or overall qualities, used as both noun and verb"
status: draft
updated: 2026-12-15
---

## Explanation
A vibe check is a fast, informal look at whether something feels right—whether a UI looks clean, copy matches your tone, or a new AI model feels smarter on your real prompts. Think of tasting soup from a spoon before serving it: you are checking the overall balance, not measuring grams of salt in a lab. In AI work, teams often do a vibe check first and run structured evals afterward.

## Why it exists
Formal test suites and benchmarks take time to build and cannot easily score subjective qualities like tone, polish, or visual flow. A quick human sanity check catches obvious awkwardness in seconds before you invest in heavier testing.

## Where the name comes from
"Vibe" is short for "vibration" in the slang sense of an overall mood or feeling, and "check" means an inspection. Wiktionary records "vibe check" as internet slang for an impromptu assessment of mood or qualities; the cited source does not name an original coiner.

## When prompting AI
Use "vibe check" when you want fast, high-level feedback on tone, layout, or clarity—and pair it with concrete criteria (such as target audience, reading level, or brand voice) so the AI gives specific critiques instead of vague praise.
