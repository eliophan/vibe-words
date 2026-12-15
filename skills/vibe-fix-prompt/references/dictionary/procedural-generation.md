---
term: "procedural generation"
slug: "procedural-generation"
fields: ["game-design", "ai-image-video"]
topics: ["generation", "level-design"]
level: "intermediate"
short_definition: "Using an algorithm to produce game content from rules and inputs."
example_prompt: "Implement procedural generation in DungeonBuilder.cs. Given a seed, produce 12 connected rooms and guarantee a reachable exit."
vague_phrases: ["make maps automatically from rules", "create a new dungeon for each run"]
ai_mistake: "An AI may place rooms independently at random and leave some layouts with an unreachable exit."
related: ["systemic-interactions", "spawn-point"]
sources:
  - title: "Wikipedia, Procedural generation"
    url: "https://en.wikipedia.org/wiki/Procedural_generation"
    supports: "Defines producing data with algorithms and describes its use for game content"
status: reviewed
updated: 2026-12-15
---

## Explanation
A dungeon builder can create many maps by combining room and connection rules. It is like following a recipe that yields different meals when you swap the allowed ingredients.

## Why it exists
Hand-authoring every layout takes time and sets a fixed upper limit on variety. An algorithm can make more layouts, but it needs checks for properties that all playable layouts must have.

## Where the name comes from
Procedural refers to following a procedure. Generation is the act of producing the content. The history of the combined phrase is undocumented in the source.

## When prompting AI
Specify what must always be true, which properties may vary, and how a seed should work. Ask the AI to validate many generated outputs.
