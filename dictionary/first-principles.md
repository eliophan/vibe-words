---
term: "first principles"
slug: first-principles
aliases: ["first principles thinking", "first-principles reasoning"]
fields: ["vibe-coding", "dev-slang"]
topics: ["learning", "reasoning"]
level: intermediate
short_definition: "The most basic facts or assumptions of a topic, which cannot be derived from anything simpler, used as the starting point for an explanation."
example_prompt: "Explain database indexes from first principles: start with how a disk reads data, then build up to a B-tree step by step. Define each new term when it first appears."
vague_phrases:
  - "explain it from the very beginning"
  - "why does this work at the lowest level"
ai_mistake: "An AI answers with a ready-made summary of the topic, so you get conclusions without the basic facts they rest on."
related: ["mental-model", "eli5"]
sources:
  - title: "Wikipedia, First principle"
    url: "https://en.wikipedia.org/wiki/First_principle"
    supports: "A first principle is a basic proposition or assumption that cannot be deduced from any other; in mathematics and formal logic these are called axioms or postulates."
status: draft
updated: 2026-12-15
---

## Explanation
A first principle is a starting fact that you do not derive from anything else. Explaining "from first principles" means you begin with those facts and build up, one step at a time. It is like learning to cook by starting with heat and salt instead of copying a full recipe.

## Why it exists
Explanations that start in the middle depend on things the reader may not know. The reader can repeat the steps but cannot adapt them when the situation changes. Building from the base shows why each step is needed, so the reader can rebuild it alone.

## Where the name comes from
Wikipedia describes a first principle as a basic proposition or assumption that cannot be deduced from another. It links the idea to first cause in philosophy and to Aristotle's followers, and says mathematics calls such starting points axioms or postulates. The exact origin of the English phrase is not given there.

## When prompting AI
Say where to start and where to stop, for example "start from how a disk reads data and end at B-trees". Ask for each step to follow from the one before. Ask the AI to define any new term when it first appears.
