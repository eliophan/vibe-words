---
term: "reasoning model"
slug: reasoning-model
aliases: ["reasoning language model", "large reasoning model", "RLM", "LRM"]
fields: ["ai-agents", "vibe-coding"]
topics: ["llm-basics", "reasoning"]
level: intermediate
short_definition: "A language model trained to work through intermediate steps on tasks that need reasoning."
example_prompt: "Use a reasoning model for this task: find why the total in checkout.ts is off by 1 cent. Show the rounding calculation, give the fixed function, and add one test that fails before the fix and passes after it."
vague_phrases:
  - "the AI that thinks before answering"
  - "a smarter model for hard problems"
ai_mistake: "An AI answers a multi-step logic or math problem in one quick pass and gives a plausible but wrong result."
related: ["chain-of-thought", "llm", "inference-llm"]
sources:
  - title: "Wikipedia, Reasoning model"
    url: "https://en.wikipedia.org/wiki/Reasoning_model"
    supports: "Reasoning language models or large reasoning models are LLMs trained to solve tasks that need several steps of reasoning, and tend to do better on logic, math and programming tasks than standard LLMs."
status: reviewed
updated: 2026-12-15
---

## Explanation
A reasoning model is trained to carry out intermediate steps before answering. Think of a student working through a problem on scratch paper before handing in a result. The extra steps can help with hard logic, math and coding problems.

## Why it exists
Some problems cannot be solved in one jump. A model that answers directly may skip a step and sound sure anyway. Training a model to work through the steps, and to revisit earlier ones, gives it room to catch its own slips on hard tasks.

## Where the name comes from
“Reasoning” refers to working through a problem in steps. The cited source also uses “reasoning language model” and “large reasoning model.” The history of the term is not documented there.

## When prompting AI
State the task, the facts it needs and how to check the answer. For code, ask for a test or a concise account of the cause. The added processing can take more time and increase cost.
