---
term: "knowledge cutoff"
slug: knowledge-cutoff
aliases: ["training cutoff", "cutoff date"]
fields: [ai-agents, vibe-coding]
topics: [llm-basics]
level: beginner
short_definition: "The date through which a model's training data covers events and facts, as reported for that model."
example_prompt: "Your knowledge cutoff may be before this library's v5 release. Read the v5 migration guide I pasted and use only the APIs it lists, not what you remember about v4."
vague_phrases:
  - "the AI doesn't know new stuff"
  - "it uses old versions of the library"
ai_mistake: "An AI may write code for an old library version, or call removed functions, because its training stops before the change."
related: [reference-docs, hallucination, grounding, model-picker, rag]
sources:
  - title: "Wikipedia: Knowledge cutoff"
    url: "https://en.wikipedia.org/wiki/Knowledge_cutoff"
    supports: "Defines knowledge cutoff and explains why it can limit recall of recent events."
  - title: "Anthropic: Transparency Hub"
    url: "https://www.anthropic.com/transparency"
    supports: "Anthropic lists a knowledge cutoff date per model, and says knowledge is most extensive and reliable up to that date."
status: reviewed
updated: 2026-12-15
---

## Explanation
A model’s cutoff is a guide to how current its built-in knowledge is. It can miss older facts too. Tools or documents can supply information about later events. Think of a printed encyclopedia: its publication date gives you an idea of what it might cover.

## Why it exists
Training uses data collected before a model is deployed. Libraries can release new versions and change their APIs while people are still using the same model.

## Where the name comes from
"Cutoff" is the point where something is cut off, here the end of the training data. Wikipedia describes the idea. It does not give a coiner or date for the phrase.

## When prompting AI
Tell the AI the versions you use. Paste current docs for anything new. Ask it to say when it is unsure whether an API still exists. Check the model's published cutoff when it matters.
