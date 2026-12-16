---
term: "soft shadows"
slug: soft-shadows
aliases: ["PCF", "percentage-closer filtering", "PCSS", "percentage-closer soft shadows", "contact shadows"]
fields: [game-design, ai-image-video]
topics: [lighting, shadows, rendering]
level: intermediate
short_definition: "Shadows with gradual, blurred edges (penumbras) rather than razor-sharp binary cutoffs, often approximated with PCF or PCSS filtering."
example_prompt: "Replace the hard jagged shadow edges with soft shadows using 3x3 PCF filtering and enable short-range contact shadows so small props stay grounded on tables."
vague_phrases:
  - "shadows look like sharp pixelated stairs instead of natural soft edges"
  - "make shadows sharper right where an object touches the floor and blurrier farther away"
  - "tiny objects look like they are floating because shadow maps miss small gaps"
ai_mistake: "An AI blurs the raw shadow depth texture directly (which corrupts depth comparisons) instead of filtering the binary shadow test results with PCF or PCSS."
related: [shadow-map, cascaded-shadow-maps, ray-traced-shadows]
sources:
  - title: "LearnOpenGL — Shadow Mapping (PCF)"
    url: "https://learnopengl.com/Advanced-Lighting/Shadows/Shadow-Mapping"
    supports: "Percentage-closer filtering (PCF) samples surrounding texels in the shadow map and averages the lit/shadowed test results to produce smoother, softer shadow edges."
updated: 2026-12-16
---

## Explanation
Soft shadows replace harsh, stair-stepped black cutouts with smooth penumbra edges that better match real light sources of non-zero size. In shadow-mapped engines, techniques like PCF (percentage-closer filtering) average several nearby depth comparisons per pixel, while PCSS widens the blur farther from the occluder and contact shadows trace short screen-space rays to catch tiny gaps. Think of the shadow under a desk lamp compared to a tiny pinhole laser: a wider bulb always casts a softer edge, especially farther from the object.

## Why it exists
A basic shadow map outputs a strict yes-or-no shadow value per texel, exposing jagged pixel blocks as soon as the camera gets close. Filtering multiple samples hides aliasing and restores the natural softness of sun and area lights.

## Where the name comes from
Soft describes the gradual edge transition (penumbra) in contrast to hard, knife-edge shadows.

## When prompting AI
Name the technique you want (PCF for cheap uniform softness, PCSS for distance-dependent softness, or screen-space contact shadows for small grounding detail) and keep sample counts bounded for your frame budget.
