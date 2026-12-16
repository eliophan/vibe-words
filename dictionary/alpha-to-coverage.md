---
term: "alpha-to-coverage"
slug: alpha-to-coverage
aliases: ["alpha tested foliage", "A2C", "dithered LOD transition"]
fields: [game-design]
topics: [foliage, rendering, shaders]
level: advanced
short_definition: "Converting a fragment's alpha opacity into a hardware MSAA sub-pixel coverage mask so foliage, grass, and fences render soft, order-independent edges without sorting glitches."
example_prompt: "Enable alpha-to-coverage on the tree leaf and chain-link fence materials with mipmap alpha scaling so foliage edges look smooth without depth-sorting artifacts or vanishing at a distance."
vague_phrases:
  - "tree leaves and grass look harsh and pixelated with cutout transparency, or sort in the wrong order with alpha blending"
  - "smooth anti-aliased edges on dense foliage without transparent sorting bugs"
  - "leaves disappear and thin out completely when viewed from far away"
ai_mistake: "An AI uses standard alpha blending on dense 3D foliage cards, causing back leaves to draw over front leaves whenever the camera rotates."
related: [anti-aliasing, mipmapping, level-of-detail]
sources:
  - title: "Wikipedia — Alpha to coverage"
    url: "https://en.wikipedia.org/wiki/Alpha_to_coverage"
    supports: "Alpha to coverage uses sub-pixel MSAA coverage dithering to render dense foliage and grass with smooth edges and proper depth testing without back-to-front sorting."
updated: 2026-12-16
---

## Explanation
Alpha-to-coverage (A2C) turns a pixel's semi-transparent alpha value into a sub-pixel coverage pattern using MSAA samples—for example, 50% alpha turns on 2 of 4 sub-pixels—while still writing full opaque depth values. Because every leaf writes to the depth buffer, overlapping branches always sort cleanly in 3D without the harsh stair-stepped edges of plain alpha cutout. Think of a fine halftone screen print: tiny solid dots blend into smooth translucent edges without needing separate transparent layers.

## Why it exists
Alpha-blended foliage requires sorting thousands of intersecting leaf cards back-to-front every frame (which fails whenever cards intersect), while hard alpha-cutout leaves look jagged and shimmer. Alpha-to-coverage gives smooth edges and rock-solid depth sorting together.

## Where the name comes from
Alpha is the opacity channel, and coverage is the GPU's sub-pixel bitmask recording which MSAA samples a triangle covers.

## When prompting AI
Verify MSAA is enabled on the render target (or use dithered alpha + TAA in deferred pipelines), and ask the AI to preserve alpha coverage across mipmaps so distant trees do not thin out and vanish.
