---
term: "input buffering"
slug: "input-buffering"
fields: ["game-design"]
topics: ["controls", "movement"]
level: "intermediate"
short_definition: "Saving a recent player command briefly so it can run as soon as it becomes valid."
example_prompt: "Add input buffering in PlayerJump.cs for jump presses up to 100 ms before landing. Each press can trigger one jump."
vague_phrases: ["remember a slightly early button press", "jump if I pressed just before landing"]
ai_mistake: "An AI may require a new press after landing and drop every input received while airborne."
related: ["coyote-time", "momentum-preservation", "game-feel"]
sources:
  - title: "Maddy Thorson, Celeste and Forgiveness"
    url: "https://www.mattmakesgames.com/articles/celeste_and_forgiveness/index.html"
    supports: "Describes remembering a jump pressed shortly before landing"
status: reviewed
updated: 2026-12-15
---

## Explanation
The game remembers that you pressed jump just before you landed. It is like an elevator that stores your floor selection while the doors finish closing.

## Why it exists
Players time actions from what they see, but the actual state changes between frames. A short window saves intended actions that would be discarded because they arrived slightly early.

## Where the name comes from
An input is a command, and a buffer keeps it for later use. The history of the phrase is undocumented in the source.

## When prompting AI
Give the AI the duration, the condition that consumes the command, and what expires or clears it. Test presses on both sides of the time boundary.
