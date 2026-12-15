---
term: collision detection
slug: collision-detection
fields: [game-design]
topics: [physics, hit-detection]
level: beginner
short_definition: Checking whether game objects touch, overlap, or intersect along their paths.
example_prompt: "Add collision detection for the player and coins in LevelScene.js. A coin should award one point and disappear when their shapes overlap. The player should keep moving through the coin's original spot."
vague_phrases: ["tell when the player touches a coin", "know when these objects hit each other"]
ai_mistake: An AI may check whether the objects' center points match, so visible overlaps often register nothing.
related: [hitbox, physics-engine, clipping-collision]
sources:
  - title: "MDN Web Docs: 2D collision detection"
    url: "https://developer.mozilla.org/en-US/docs/Games/Techniques/2D_collision_detection"
    supports: "Describes using simple shapes and intersection tests to identify collisions between 2D game entities."
status: reviewed
updated: 2026-12-15
---

## Explanation
A game can test whether two rectangles overlap to tell whether the objects they represent have met. It is like laying two paper shapes on a table and checking whether they cover any of the same space. The game then uses its own rules to decide what the contact means.

## Why it exists
Drawing two objects in the same place does not tell the game that a player should pick up a coin or stop at a wall. Those rules need a geometric test. Simple shapes make it practical to do that test many times per update.

## Where the name comes from
Collision is the contact or intersection being checked, and detection is the act of finding it. The source documents this usage. The history of the phrase is undocumented in that source.

## When prompting AI
Name the objects that should be checked and what should happen on contact, such as stopping, scoring, or taking damage. For fast objects, ask to test a hit that crosses a target between two updates.
