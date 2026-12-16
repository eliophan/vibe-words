---
term: "fixed timestep"
slug: fixed-timestep
aliases: ["fixed delta time", "accumulator game loop", "fixed update"]
fields: [game-design]
topics: [physics, architecture, game-feel]
level: beginner
short_definition: "Stepping physics at a constant interval (such as 60 Hz) via a time accumulator so movement and collisions behave identically across refresh rates."
example_prompt: "Refactor the game loop to use a fixed timestep (`dt = 1 / 60`) with a clamped frame-time accumulator and render interpolation so jumping and collision physics behave identically at 30, 60, and 144 FPS."
vague_phrases:
  - "the player jumps higher on a 144Hz monitor than on a 60Hz laptop"
  - "switching browser tabs causes huge delta-time spikes that make objects tunnel straight through walls"
  - "decouple physics update rate from variable rendering frame rate"
ai_mistake: "An AI passes raw variable `deltaTime` straight into Euler physics integration without clamping or a fixed accumulator, causing different jump arcs per monitor refresh rate and wall tunneling during frame hitches."
related: [frame-budget, physics-engine, rollback-netcode, rigid-body-physics]
sources:
  - title: "Gaffer On Games — Fix Your Timestep!"
    url: "https://gafferongames.com/post/fix_your_timestep/"
    supports: "Stepping simulation in fixed delta-time chunks fed by a clamped frame-time accumulator (with render interpolation for leftover time) keeps physics deterministic and stable across frame rates."
updated: 2026-12-16
---

## Explanation
A fixed timestep runs physics and core gameplay logic in identical, predictable time slices—typically `1/60` second—by adding each frame's elapsed real time into an accumulator and consuming as many fixed slices as fit (clamping huge hitches so the game never enters a "spiral of death"). Rendering then smoothly interpolates positions using the tiny leftover remainder (`alpha = accumulator / dt`) so motion stays silky at 120 or 240 Hz. Think of measuring flour with a single standardized cup rather than eyeballing random scoops: every batch comes out identical on any machine.

## Why it exists
Variable frame-time physics behaves differently at 30 FPS versus 144 FPS—changing jump heights, breaking replays, and letting fast bullets tunnel straight through walls whenever a tab stutters.

## Where the name comes from
Literally using a *fixed* (constant) *timestep* (`dt`) for every simulation step rather than a variable per-frame delta.

## When prompting AI
Specify the fixed tick rate (usually 60 Hz), clamp incoming frame `dt` (for example `Math.min(rawDt, 0.25)` to survive tab-switching pauses), and interpolate rendered transforms between `previousState` and `currentState` by `accumulator / fixedDt`.
