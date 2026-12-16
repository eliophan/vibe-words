---
term: "ray-traced shadows"
slug: ray-traced-shadows
aliases: ["ray-traced AO", "RTAO", "hardware ray tracing shadows", "distance field shadows"]
fields: [game-design]
topics: [lighting, shadows, rendering]
level: advanced
short_definition: "Shadows computed by shooting geometric rays from surface points toward light sources to test exact visibility, avoiding shadow-map resolution limits and bias artifacts."
example_prompt: "Enable ray-traced shadows for the main directional sun light with a 0.5-degree angular radius and temporal denoising, while keeping shadow maps as a fallback for non-RT GPUs."
vague_phrases:
  - "eliminate shadow acne and blocky shadow maps with exact light-visibility rays"
  - "accurate soft shadows from large area lights without shadow cascades"
  - "use hardware ray tracing for crisp contact shadows and natural penumbras"
ai_mistake: "An AI turns on multi-sample ray-traced shadows per pixel without a denoiser or GPU fallback, tanking frame rates or leaving heavy salt-and-pepper noise."
related: [shadow-map, soft-shadows, ssao, global-illumination]
sources:
  - title: "Wikipedia — Ray tracing (graphics)"
    url: "https://en.wikipedia.org/wiki/Ray_tracing_(graphics)"
    supports: "Ray tracing simulates optical effects including soft shadows and ambient occlusion by tracing light paths against scene geometry."
updated: 2026-12-16
---

## Explanation
Ray-traced shadows determine whether a pixel is lit by shooting one or more rays directly from the surface toward the light source and checking if any 3D geometry intersects the ray. When rays are jittered across the area of a light, the shadow naturally stays crisp right at the contact point and softens with distance, with none of the pixelation or bias artifacts of shadow maps. Think of stretching a taut string from a spot on the floor to the lightbulb: if the string hits a chair leg, that spot is in shadow.

## Why it exists
Shadow maps trade accuracy for speed and break down on thin geometry, huge view distances, and large area lights, causing peter-panning, shadow acne, and cascade seams. Tracing visibility rays directly against scene geometry solves those precision limits when hardware ray tracing is available.

## Where the name comes from
Ray-traced describes following straight-line light rays through 3D geometry to compute shadows.

## When prompting AI
Name which lights should use ray-traced shadows, specify the light's source radius (for natural softness), require a denoiser so 1–2 rays per pixel look clean, and keep a shadow-map fallback for hardware without ray tracing.
