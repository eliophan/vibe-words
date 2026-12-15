---
term: "knowledge cutoff"
slug: knowledge-cutoff
aliases: ["training cutoff", "cutoff date"]
fields: [ai-agents, vibe-coding]
topics: [llm-basics]
level: beginner
short_definition: "The date after which a language model has no training data, so it does not reliably know later events or releases."
example_prompt: "Your knowledge cutoff may be before this library's v5 release. Read the v5 migration guide I pasted and use only the APIs it lists, not what you remember about v4."
vague_phrases:
  - "the AI doesn't know new stuff"
  - "it uses old versions of the library"
ai_mistake: "An AI may write code for an old library version, or call removed functions, because its training stops before the change."
related: [reference-docs, hallucination, grounding, model-picker, rag]
sources:
  - title: "Wikipedia: Knowledge cutoff"
    url: "https://en.wikipedia.org/wiki/Knowledge_cutoff"
    supports: "A knowledge cutoff is the point in time beyond which a model has no training data; its knowledge is fixed at the date its training data extends to."
  - title: "Anthropic: Transparency Hub"
    url: "https://www.anthropic.com/transparency"
    supports: "Anthropic lists a knowledge cutoff date per model, and says knowledge is most extensive and reliable up to that date."
status: draft
updated: 2026-12-15
---

## Explanation
A model learns from a fixed pile of text collected up to some date. That date is its knowledge cutoff. Anything newer is outside what it learned.
Think of a printed encyclopedia: it is accurate until the day it went to press.

## Why it exists
Training a model takes a lot of time and money, and it happens once, on data collected earlier. The model is then used for months or years. During that time libraries ship new versions and APIs change, but the model's learning does not move.

## Where the name comes from
"Cutoff" is the point where something is cut off, here the end of the training data. Wikipedia describes the idea. It does not give a coiner or date for the phrase.

## When prompting AI
Tell the AI the versions you use. Paste current docs for anything new. Ask it to say when it is unsure whether an API still exists. Check the model's published cutoff when it matters.
