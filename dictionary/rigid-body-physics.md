---
term: "rigid body physics"
slug: rigid-body-physics
aliases: ["rigid body", "soft body physics", "mesh fracture", "destructible geometry"]
fields: [game-design]
topics: [physics, vfx, 3d-graphics]
level: beginner
short_definition: "Simulating solid objects that move, rotate, bounce, and collide under forces and gravity without bending or deforming—extended by fracture pieces for destruction."
example_prompt: "Set up rigid body physics with convex hull colliders and sleep thresholds for the stacked wooden crates, swapping to pre-fractured debris chunks with short lifetime despawn when hit by an explosion."
vague_phrases:
  - "crates and barrels should topple, roll, and bounce realistically when bumped or exploded"
  - "stacked boxes jitter endlessly and never come to rest"
  - "shatter a concrete pillar into flying solid debris chunks on impact"
ai_mistake: "An AI attaches full high-polygon triangle-mesh colliders to dynamic rigid bodies, causing tunneling, jittering stacks, and heavy CPU collision bottlenecks."
related: [physics-engine, cloth-simulation, active-ragdolls, particle-system]
sources:
  - title: "Wikipedia — Rigid body dynamics"
    url: "https://en.wikipedia.org/wiki/Rigid_body_dynamics"
    supports: "Rigid body dynamics models the motion, rotation, and collision response of idealized solid objects that do not deform under forces."
updated: 2026-12-16
---

## Explanation
Rigid body physics simulates solid props—crates, vehicles, boulders, or shattered concrete chunks—under gravity, impulse, friction, and angular momentum using simplified collision shapes (boxes, spheres, capsules, or convex hulls). For destructible walls and pillars, engines swap an intact mesh for pre-fractured rigid body pieces on impact and let resting pieces "sleep" to save CPU. Think of knocking over a tower of wooden blocks: each block stays perfectly solid while tumbling, spinning, and bouncing off the floor.

## Why it exists
Hand-animating every possible collision, bounce, and debris pile is impossible in interactive 3D worlds. Rigid body simulation makes environments feel tactile and reactive whenever players knock over props or blow apart cover.

## Where the name comes from
Rigid body comes from classical mechanics: a solid body whose internal shape stays rigid (non-deforming), in contrast to soft-body or cloth simulation.

## When prompting AI
Ask for simplified primitive or convex-hull colliders (never raw high-poly meshes) on dynamic bodies, run physics on a fixed timestep, enable continuous collision detection (CCD) for fast projectiles, and set sleep thresholds plus debris caps so scattered chunks do not drag down frame rate.
