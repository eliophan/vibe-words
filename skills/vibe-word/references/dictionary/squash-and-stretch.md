---
term: "squash and stretch"
slug: squash-and-stretch
aliases: ["anticipation", "follow-through", "game juice"]
fields: [game-design, frontend-ui, ai-image-video]
topics: [animation, game-feel, motion]
level: beginner
short_definition: "Temporarily compressing and elongating a moving object while preserving its overall volume—paired with anticipation and follow-through—to convey speed, weight, and elasticity."
example_prompt: "Add volume-preserving squash and stretch to the player jump: compress scale to (1.18, 0.85, 1.18) on landing, stretch to (0.88, 1.16, 0.88) on takeoff, and spring back to (1, 1, 1) over 140ms."
vague_phrases:
  - "jumping and landing feel stiff like a rigid plastic block"
  - "give characters, balls, and UI buttons lively elastic bounce and weight"
  - "add anticipation before a jump and overshoot recovery on landing"
ai_mistake: "An AI scales only the Y axis without inversely scaling X and Z, making objects visibly shrink or swell in total volume instead of feeling elastic."
related: [hitstop, screen-shake, easing, spring-animation]
sources:
  - title: "Wikipedia — Squash and stretch"
    url: "https://en.wikipedia.org/wiki/Squash_and_stretch"
    supports: "Squash and stretch deforms a moving object along its line of action while preserving overall volume to communicate mass, inertia, and elasticity."
updated: 2026-12-16
---

## Explanation
Squash and stretch is a foundational animation principle that elongates a character or prop slightly during fast takeoff/fall and flattens it briefly on impact—always preserving total volume (when height shrinks, width expands). Combined with brief anticipation before an action and follow-through after stopping, it gives even simple geometric shapes unmistakable weight and life ("juice"). Think of bouncing a half-full flour sack or rubber ball: it flattens wide when it hits the table and stretches tall as it springs back up.

## Why it exists
Rigidly translating meshes at constant scale looks robotic and weightless because real physical bodies flex slightly under acceleration and impact. Even subtle 10–15% volume-preserving squash on landing immediately elevates game feel.

## Where the name comes from
Named from Disney's classic 12 principles of animation: squashing on impact and stretching in motion.

## When prompting AI
Require volume preservation (`scaleX = scaleZ = 1 / Math.sqrt(scaleY)`), anchor the pivot at the object's feet/base so it squashes into the floor rather than shrinking into mid-air, and keep the scale deformation subtle and brief (100–160ms).
