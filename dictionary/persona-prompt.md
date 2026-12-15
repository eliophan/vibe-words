---
term: "persona prompt"
slug: persona-prompt
aliases: ["role prompt"]
fields: ["ai-agents", "vibe-coding"]
topics: ["prompting", "roles"]
level: beginner
short_definition: "An instruction that gives an AI a role to guide its point of view, tone, or focus."
example_prompt: "Use a persona prompt for this review: act as an accessibility reviewer and report keyboard and screen-reader issues in Checkout.tsx with file references."
vague_phrases:
  - "answer as an accessibility reviewer"
  - "take the role of a copy editor"
ai_mistake: "An AI may deliver a general code review and miss the accessibility checks the user cares about."
related: ["prompt-llm", "system-prompt"]
sources:
  - title: "Google, Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    supports: "Recommends placing role definitions (persona) in system instructions or the start of a prompt, with role examples."
status: reviewed
updated: 2026-12-15
---

## Explanation
A persona prompt asks the model to approach a task from a named role. It is like asking people to review a menu from a diner’s point of view. A well-chosen role helps tell the model where to focus.

## Why it exists
General requests leave many aspects of a task competing for attention. A role narrows the perspective, while detailed criteria tell the model exactly what to check.

## Where the name comes from
Persona refers to the role the model is asked to take, and prompt is the instruction it receives. The cited source shows role instructions and does not document the phrase's history.

## When prompting AI
Pair the role with concrete actions, evidence, and output format. If a standard matters, name the standard and the relevant criteria.
