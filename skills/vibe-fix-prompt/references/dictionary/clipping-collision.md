---
term: "clipping"
slug: "clipping-collision"
sense: "collision in games"
fields: ["game-design", "testing-debugging"]
topics: ["collision", "physics"]
level: "beginner"
short_definition: "An unintended overlap or pass-through between objects that the game should keep apart."
example_prompt: "Fix clipping in PlayerCollision.cs. Test a capsule moving at 12 m/s against a wall 10 cm thick using continuous collision checks."
vague_phrases: ["stop the character going through walls", "keep the player from sticking through doors"]
ai_mistake: "An AI may change the camera's near clip plane while the character still passes through the wall."
related: ["hitbox", "softlock"]
sources:
  - title: "Wiktionary, clip"
    url: "https://en.wiktionary.org/wiki/clip"
    supports: "Documents the video game verb clip, meaning to move through or into a rendered object or barrier"
  - title: "Wikipedia, Glossary of video game terms"
    url: "https://en.wikipedia.org/wiki/Glossary_of_video_game_terms"
    supports: "Documents clipping as collision boundary enforcement, noclip as the cheat that disables it, and the separate graphics sense"
status: reviewed
updated: 2026-12-15
---

## Explanation
A character can end up partly inside a wall or step straight through it when the collision rule fails. It looks like a drawer sliding through a cabinet panel that should stop it.

## Why it exists
A game draws shapes and checks their physical boundaries in separate steps. If the checked shape is too small or a fast object crosses a thin wall between checks, the visible bodies can overlap or pass through.

## Where the name comes from
In game collision, clipping names the boundary enforcement that noclip mode disables.
Wiktionary also records the video game verb "clip", meaning to move through or into an object or barrier, as in clipping through walls.
The sources document both senses but not which came first or how the second arose.

## When prompting AI
Tell the AI which bodies overlap, whether their collision shapes match what is drawn, and their maximum speed. Ask for a prevention test at the relevant time step.
