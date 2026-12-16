---
term: "flow map"
slug: flow-map
aliases: ["flow maps", "UV flow map", "directional flow"]
fields: [game-design]
topics: [water, textures, shaders]
level: intermediate
short_definition: "A 2D texture encoding directional velocity vectors in its red and green channels so shaders warp and scroll water, lava, or clouds around obstacles."
example_prompt: "Drive the river shader with a flow map painted around bridge pillars and boulders, blending two half-phase-offset UV cycles so ripples bend smoothly around rocks without visible looping resets."
vague_phrases:
  - "make a river texture flow around rocks and bend along curves instead of scrolling in one straight line"
  - "animate swirling lava or water currents around obstacles in a shader"
  - "texture scrolling resets abruptly every few seconds when distorting UVs"
ai_mistake: "An AI scrolls UVs along a single vector or distorts UVs with one unblended timer, causing either straight-line river flow through rocks or a visible jump when the loop resets."
related: [gerstner-waves, normal-map, refraction]
sources:
  - title: "Wikipedia — Texture mapping"
    url: "https://en.wikipedia.org/wiki/Texture_mapping"
    supports: "Shaders manipulate 2D texture coordinates (UV space) to map and animate surface textures across 3D geometry."
updated: 2026-12-16
---

## Explanation
A flow map stores a 2D direction and speed vector at every pixel (typically R for horizontal X velocity, G for vertical Y velocity). A shader reads those vectors to push texture coordinates along curving currents—letting a river split around boulders, swirl in eddies, and accelerate over rapids—while cross-fading two time-shifted samples so the stretched texture seamlessly resets before distorting too far. Think of drawing tiny arrows on a map of a stream so every ripple knows which way to drift.

## Why it exists
Linear UV scrolling moves an entire water plane in one rigid direction, looking completely fake as soon as a river curves or meets a rock. Flow maps give artists cheap, arbitrary directional motion without running expensive 3D fluid simulations.

## Where the name comes from
Flow describes the fluid current direction, and map refers to the 2D texture storing those velocity vectors.

## When prompting AI
Ask for two-phase time blending (two samples offset by half a cycle, blended with a triangle wave) so the UV distortion never snaps back visibly, and specify linear color space for the flow map texture so neutral `0.5, 0.5` stays zero-velocity.
