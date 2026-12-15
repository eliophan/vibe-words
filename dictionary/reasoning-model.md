---
term: "reasoning model"
slug: reasoning-model
aliases: ["reasoning language model", "large reasoning model", "RLM", "LRM"]
fields: ["ai-agents", "vibe-coding"]
topics: ["llm-basics", "reasoning"]
level: intermediate
short_definition: "A language model trained to work through several steps of reasoning before it gives its answer."
example_prompt: "Use a reasoning model for this task: find why the total in checkout.ts is off by 1 cent. Work through the rounding steps, then give the fixed function and one test that fails before the fix."
vague_phrases:
  - "the AI that thinks before answering"
  - "a smarter model for hard problems"
ai_mistake: "An AI answers a multi-step logic or math problem in one quick pass and gives a plausible but wrong result."
related: ["chain-of-thought", "llm", "inference-llm"]
sources:
  - title: "Wikipedia, Reasoning model"
    url: "https://en.wikipedia.org/wiki/Reasoning_model"
    supports: "Reasoning language models or large reasoning models are LLMs trained to solve tasks that need several steps of reasoning, and tend to do better on logic, math and programming tasks than standard LLMs."
status: draft
updated: 2026-12-15
---

## Explanation
A reasoning model spends effort on intermediate steps before it answers. It is like a student who writes out the working on scratch paper instead of blurting a number. It tends to do better on logic, math and programming problems that need several steps.

## Why it exists
Some problems cannot be solved in one jump. A model that answers directly may skip a step and sound sure anyway. Training a model to work through the steps, and to revisit earlier ones, gives it room to catch its own slips on hard tasks.

## Where the name comes from
The name says what the model is built to do: reason through a task. Wikipedia also lists the names reasoning language model and large reasoning model. The page excerpt does not credit one person or date for the term.

## When prompting AI
Use one for hard, multi-step tasks, and keep simple lookups for a faster model. State the task, the facts it needs and the check that shows success. Expect slower and more costly replies than a standard model.
