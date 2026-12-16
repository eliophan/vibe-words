---
term: "refraction"
slug: refraction
aliases: ["optical refraction", "index of refraction", "IOR", "water refraction"]
fields: [game-design, ai-image-video]
topics: [water, materials, shaders]
level: beginner
short_definition: "The bending of light rays as they pass from one transparent medium into another—like air into water or glass—visibly distorting objects seen behind the surface."
example_prompt: "Add screen-space refraction driven by the water normal map with an index of refraction of 1.33 and depth-based tinting so submerged rocks bend smoothly under ripples without bleeding above-water objects."
vague_phrases:
  - "objects underwater should look bent and wavy through ripples instead of plain transparent"
  - "glass windows and bottles should distort the background behind them"
  - "set realistic bending strength for water versus glass in a transparent shader"
ai_mistake: "An AI samples distorted screen UVs without checking scene depth, accidentally refracting objects standing in front of the water onto the water surface."
related: [fresnel-effect, water-caustics, gerstner-waves, pbr]
sources:
  - title: "Wikipedia — Refraction"
    url: "https://en.wikipedia.org/wiki/Refraction"
    supports: "Refraction is the redirection of light waves caused by a change in speed when passing between media with different indices of refraction."
updated: 2026-12-16
---

## Explanation
Refraction bends light whenever it crosses between materials of different density—such as air (IOR 1.0) into water (1.33) or glass (1.5)—shifting and warping whatever sits behind the surface. In real-time games, transparent shaders sample the already-rendered background texture at slightly offset UV coordinates driven by the surface's normal map. Think of placing a straight straw into a glass of water: the submerged half immediately appears bent and shifted at the waterline.

## Why it exists
Plain alpha transparency looks like stretched cellophane wrap because light passes straight through without bending. Adding refraction (paired with Fresnel reflectance and depth absorption) is what makes glass, ice, and clear water read as solid optical materials.

## Where the name comes from
From Latin *refringere* ("to break up" or "turn back"), describing the sudden bend in a light ray's path at a boundary.

## When prompting AI
State the material's index of refraction (1.33 for water, 1.5 for glass), ask for a depth-buffer check in screen-space refraction so foreground objects do not bleed into the water, and combine refraction with Fresnel so grazing angles transition to reflection.
