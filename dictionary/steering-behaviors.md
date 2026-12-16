---
term: "steering behaviors"
slug: steering-behaviors
aliases: ["boids", "flocking", "local obstacle avoidance"]
fields: [game-design]
topics: [game-ai, movement, physics]
level: beginner
short_definition: "Combining lightweight directional forces—seek, flee, arrive, separation, alignment, cohesion, and obstacle avoidance—so agents and crowds move fluidly without robotic lines."
example_prompt: "Add steering behaviors to the zombie horde: blend path-following seek with neighbor separation and arrive deceleration so 80 enemies swarm organically instead of stacking into one overlapping blob."
vague_phrases:
  - "enemies chasing the player all stack into one exact overlapping point"
  - "make a flock of birds, fish, or a crowd of enemies weave smoothly around each other"
  - "AI units turn abruptly at sharp 90-degree corners instead of curving smoothly"
ai_mistake: "An AI sets every chasing enemy's velocity straight toward the player without separation forces, causing all 30 enemies to merge into a single clipping clump."
related: [navmesh, a-star-pathfinding, spatial-hashing]
sources:
  - title: "Wikipedia — Boids"
    url: "https://en.wikipedia.org/wiki/Boids"
    supports: "Craig Reynolds's Boids model combines local steering rules (separation, alignment, cohesion) to produce organic group and crowd movement."
updated: 2026-12-16
---

## Explanation
Steering behaviors calculate smooth acceleration forces each frame from simple local rules—**Seek** (steer toward a target), **Arrive** (slow down smoothly before reaching it), **Wander** (organic meandering), and the classic Boids flocking trio (**Separation** to keep personal space, **Alignment** to match neighbors' direction, and **Cohesion** to stay with the group). Summing and clamping those forces makes crowds, drones, and wildlife move like living creatures. Think of walking through a busy subway concourse: you steer gently around shoulders and match the flow without plotting a mathematical grid path for every step.

## Why it exists
Global pathfinding (like A* on a navmesh) produces a static list of waypoints, not natural local motion. Steering behaviors turn rigid waypoint lines into fluid, collision-free movement that reacts instantly to moving crowds.

## Where the name comes from
Coined by Craig Reynolds: agents compute *steering* forces (like turning a wheel) rather than teleporting velocities directly.

## When prompting AI
Specify which forces to blend (for example, `followPath` + `separation` + `obstacleAvoidance`), clamp maximum steering force and speed for smooth turning radii, and query nearby neighbors with a spatial hash or quadtree so crowd checks stay fast.
