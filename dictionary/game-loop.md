---
term: game loop
slug: game-loop
fields: [game-design]
topics: [timing, rendering]
level: beginner
short_definition: A repeating cycle that updates the game and draws the result, usually using the latest player input.
example_prompt: "Build one game loop in game.js using requestAnimationFrame. Read input, update the world, then draw. After five restarts, a held key should still move the player at the same speed."
vague_phrases: ["make the game run continuously", "keep the canvas updating"]
ai_mistake: An AI may start a new update timer on every restart, so the player and enemies move faster each time.
related: [delta-time, frame-rate]
sources:
  - title: "MDN Web Docs: Anatomy of a video game"
    url: "https://developer.mozilla.org/en-US/docs/Games/Anatomy"
    supports: "Uses game loop for the repeating game cycle and shows update and render calls with requestAnimationFrame."
status: reviewed
updated: 2026-12-15
---

## Explanation
In a real-time canvas game, the game loop reads input, advances movement and rules, then draws the result. The cycle is like a cook who keeps checking new orders, preparing food, and putting finished dishes on the counter. Some games advance when a player takes a turn.

## Why it exists
A world can change even while the player holds a key steady or does nothing. A falling object still needs to move between input events. A shared cycle lets the game advance its rules and display the resulting state in a predictable order.

## Where the name comes from
Game names what runs, and loop describes the repeated cycle. The source documents this use. The history of the phrase is undocumented in that source.

## When prompting AI
Name the engine's update callback, or ask for one requestAnimationFrame chain in a plain browser game. Specify the order of input, updates, and drawing, and when the cycle stops or restarts.
