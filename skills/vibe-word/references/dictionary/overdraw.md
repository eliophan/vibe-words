---
term: "overdraw"
slug: overdraw
aliases: ["overdraw reduction", "early-Z prepass", "variable rate shading", "async compute", "render graph"]
fields: [game-design]
topics: [performance, rendering, shaders]
level: intermediate
short_definition: "Shading the same screen pixel multiple times in one frame because closer opaque geometry or stacked transparent layers (smoke, foliage, UI) overlap."
example_prompt: "Run an early-Z depth prepass before heavy PBR shading and tighten transparent smoke particle quads to cut overdraw in half on the forest scene."
vague_phrases:
  - "frame rate tanks whenever the camera looks through layered smoke, bushes, or glass"
  - "the GPU wastes time shading pixels that get covered up by closer objects in the same frame"
  - "reduce wasted pixel-shader work from overlapping transparent layers"
ai_mistake: "An AI draws large square transparent sprites that are 80% empty alpha padding, causing massive invisible pixel overdraw across the screen."
related: [particle-system, occlusion-culling, frame-budget, deferred-rendering]
sources:
  - title: "Wikipedia — Z-buffering"
    url: "https://en.wikipedia.org/wiki/Z-buffering"
    supports: "Depth buffering (Z-buffering) and front-to-back or depth-prepass ordering avoid shading occluded surfaces and mitigate overdraw."
updated: 2026-12-16
---

## Explanation
Overdraw happens when the GPU runs its pixel shader on the same screen pixel two, five, or twenty times in a single frame—either because back opaque objects were drawn before front ones, or because layers of semi-transparent smoke, foliage, and UI stack on top of each other. Engines fight overdraw by sorting opaque meshes front-to-back, running a fast depth-only prepass (early-Z) so hidden pixels are rejected before expensive shading, trimming tight polygon cutouts around transparent sprites, and using Variable Rate Shading (VRS) on low-detail regions. Think of painting a bedroom wall four different colors in a row only to cover all of them with wallpaper at the end.

## Why it exists
Fragment shaders with PBR lighting, shadows, and volumetric blends are often the heaviest cost per frame. Every unnecessary layer shaded on the same pixel directly multiplies GPU fill-rate cost.

## Where the name comes from
Literally drawing over the same screen pixel more than once within one frame.

## When prompting AI
Ask for front-to-back opaque sorting or an early-Z depth prepass, trim tight meshes around alpha-tested foliage and particle sprites to eliminate empty transparent corners, and cap overlapping transparent particle layers in a profiler overdraw view.
