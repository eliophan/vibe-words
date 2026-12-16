---
term: "fluid simulation"
slug: fluid-simulation
aliases: ["smoke simulation", "fire simulation", "Eulerian fluid", "SPH fluid"]
fields: [game-design, ai-image-video]
topics: [physics, vfx, shaders]
level: advanced
short_definition: "Simulating the swirling motion of liquids, smoke, or fire numerically—either pre-baked into flipbook textures or run on a lightweight real-time GPU grid."
example_prompt: "Bake an offline fluid simulation of a fuel explosion into a 64-frame RGBA flipbook with motion vectors for real-time particles, rather than running an expensive 3D Navier-Stokes solver every frame."
vague_phrases:
  - "realistic swirling smoke plumes, billowing fire, and splashing liquid physics"
  - "real-time 3D smoke solver is way too slow for 60 FPS gameplay"
  - "pre-bake realistic fluid and fire motion into game-ready flipbook textures"
ai_mistake: "An AI attempts a full high-resolution 3D Navier-Stokes fluid solver on the CPU during gameplay instead of using a lightweight 2D/GPU grid or pre-baked fluid flipbooks."
related: [particle-system, gerstner-waves, flow-map]
sources:
  - title: "Wikipedia — Fluid animation"
    url: "https://en.wikipedia.org/wiki/Fluid_animation"
    supports: "Fluid animation numerically approximates the Euler or Navier-Stokes equations to simulate realistic liquid, smoke, and fire motion across offline and real-time budgets."
updated: 2026-12-16
---

## Explanation
Fluid simulation solves simplified fluid-dynamics equations on either a 2D/3D grid (Eulerian) or a cloud of interacting particles (SPH) to produce natural curling vortices, billowing fire, and splashing water. Because full 3D solvers are expensive, most real-time games either bake offline fluid sims into animated flipbook textures for particles or run low-resolution GPU 2D/3D solvers selectively around hero effects. Think of stirring cream into coffee: the curling tendrils follow real fluid momentum that simple straight-line particle emitters cannot fake easily.

## Why it exists
Plain particle emitters drift in predictable straight lines or cones, whereas real fire, explosions, and splashes curl, swirl, and collide with walls. Fluid simulation (baked or GPU-accelerated) supplies believable turbulent motion.

## Where the name comes from
Fluid covers both liquids and gases (water, smoke, fire) governed by fluid-dynamics equations.

## When prompting AI
Clarify immediately whether you want a real-time lightweight GPU fluid grid (for interactive smoke/water ripples) or pre-baked fluid flipbooks (for explosions and fire at high FPS), and cap grid resolution and solver iterations to protect your frame budget.
