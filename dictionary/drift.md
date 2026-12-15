---
term: drift
slug: drift
aliases: [goal drift, prompt drift, instruction drift]
fields: [ai-agents, vibe-coding]
topics: [llm-reliability, coding-workflow]
level: intermediate
short_definition: Gradual movement of an AI agent away from the user's original goal or constraints over multiple turns or steps.
example_prompt: "Before making the next edit in src/checkout/, check for drift: re-read my original 3 requirements and confirm every file you touched still serves them."
vague_phrases:
  - the AI went off track in a long chat
  - it slowly stopped following what I asked at the start
  - it wandered away from the original task
ai_mistake: After several debugging turns, an AI may start refactoring unrelated modules or changing the feature's behavior instead of solving the original bug.
related: [instruction-forgetting, context-window, scope-creep, out-of-scope]
english_example: "By turn twelve the agent showed clear goal drift and was rewriting the CSS instead of fixing the API bug."
sources:
  - title: "arXiv: Technical Report: Evaluating Goal Drift in Language Model Agents (Arike et al., 2025)"
    url: "https://arxiv.org/abs/2505.02709"
    supports: "defines and evaluates goal drift in language model agents over extended interactions"
  - title: "IBM: What Is Model Drift?"
    url: "https://www.ibm.com/think/topics/model-drift"
    supports: "general ML background on drift as degradation or divergence from expected behavior over time"
status: draft
updated: 2026-12-15
---

## Explanation
Drift is when an AI starts out following your instructions, then gradually wanders onto side quests or drops your original constraints as a session grows longer. Think of a boat whose compass is off by two degrees: each minute looks fine, but after an hour you are miles off course. In coding sessions, drift turns a focused bug fix into a messy detour.

## Why it exists
Over many turns, tool outputs, error messages, and follow-up nudges pile up in the context window and compete with your initial goal. Each small workaround or side fix shifts what looks most salient next, so the model optimizes for the latest local problem instead of the original specification.

## Where the name comes from
"Drift" is borrowed from the physical sense of being carried slowly off course by a current or wind. Machine learning already used "model drift" and "data drift", and agent researchers extended it to "goal drift" for agents that stray from their assigned objective.

## When prompting AI
Keep tasks short, restate the core goal and out-of-scope boundaries after major turns, or start a fresh chat with a concise summary when you notice drift. Having the agent check a written plan or checklist before each edit keeps it anchored.
