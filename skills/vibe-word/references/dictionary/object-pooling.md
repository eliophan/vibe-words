---
term: "object pooling"
slug: object-pooling
aliases: ["object pool", "entity pool", "memory pooling"]
fields: [game-design, backend-database]
topics: [performance, memory, architecture]
level: beginner
short_definition: "Pre-allocating a reusable pool of short-lived objects—such as bullets, particles, or damage popups—and recycling them on release to eliminate garbage-collection stutters."
example_prompt: "Replace `new Bullet()` and `destroy()` calls with object pooling pre-warmed to 500 bullets, resetting velocity, owner, and lifetime on checkout so rapid gunfire never triggers garbage-collection frame spikes."
vague_phrases:
  - "the game hitches every few seconds during intense shooting because garbage collection pauses the frame"
  - "pre-create and recycle bullets, enemies, and sparks instead of instantiating and destroying them every frame"
  - "zero-allocation recycling pool for short-lived game objects"
ai_mistake: "An AI forgets to reset all fields (like leftover velocity, timers, or event listeners) when returning a pooled object, causing recycled bullets to fly off with stale state."
related: [frame-budget, particle-system, spatial-hashing, connection-pooling]
sources:
  - title: "Wikipedia — Object pool pattern"
    url: "https://en.wikipedia.org/wiki/Object_pool_pattern"
    supports: "An object pool maintains pre-initialized reusable instances checked out on demand and returned instead of repeatedly allocating and destroying objects."
updated: 2026-12-16
---

## Explanation
Object pooling pre-allocates a fixed array of frequently spawned objects—bullets, hit sparks, floating damage numbers, or enemy projectiles—during level load. When a gun fires, the game grabs an inactive bullet from the pool, resets its position and velocity, and activates it; when it hits a wall, it simply marks itself inactive and returns to the pool instead of being deleted. Think of washing and reusing cafeteria trays instead of manufacturing and throwing away a brand-new plastic tray for every single meal.

## Why it exists
Creating and destroying hundreds of objects per second in garbage-collected runtimes (C#, JavaScript/TypeScript, Java) triggers sudden stop-the-world GC pauses that shatter 16.6 ms frame budgets right in the middle of action.

## Where the name comes from
A shared *pool* of ready-to-use *objects* checked out and returned cleanly.

## When prompting AI
Ask to pre-warm the pool at scene load, define an explicit `reset()` method that clears every mutable field (velocity, timers, trails, target refs), and specify overflow behavior when the pool is full (recycle the oldest active item vs grow cleanly).
