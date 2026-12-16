---
term: "temporal anti-aliasing"
slug: temporal-anti-aliasing
aliases: ["TAA", "temporal reprojection", "subpixel jitter"]
fields: [game-design]
topics: [rendering, post-processing, performance]
level: intermediate
short_definition: "Smoothing both geometry edges and shimmering specular highlights by jittering the camera sub-pixel each frame and blending samples across previous frames using motion vectors."
example_prompt: "Implement temporal anti-aliasing with an 8-point Halton subpixel jitter sequence, motion-vector reprojection, and neighborhood color clamping so specular edges stop shimmering without ghosting behind moving characters."
vague_phrases:
  - "smooth both jagged edges and shimmering specular reflections across frames"
  - "moving characters leave smeary ghost trails behind them in a deferred renderer"
  - "blend previous frames together using sub-pixel camera jitter"
ai_mistake: "An AI blends the previous frame with a fixed weight without motion-vector reprojection or neighborhood color clamping, causing heavy ghosting trails whenever the camera or objects move."
related: [anti-aliasing, motion-vectors, super-resolution, denoising]
sources:
  - title: "Wikipedia — Temporal anti-aliasing"
    url: "https://en.wikipedia.org/wiki/Temporal_anti-aliasing"
    supports: "Temporal anti-aliasing (TAA) combines subpixel-shifted samples from previous frames to remove spatial and temporal aliasing (jaggies and shimmer) in real-time 3D rendering."
updated: 2026-12-16
---

## Explanation
Temporal anti-aliasing (TAA) shifts the camera projection by a tiny fraction of a pixel (subpixel jitter) on every frame and blends the new frame with reprojected history from previous frames using per-pixel motion vectors. Over just a few frames, each pixel accumulates multiple sub-pixel samples—smoothing both polygon jaggies and shimmering thin specular highlights at low cost. Think of taking several slightly shifted photos in rapid succession and stacking them to reveal crisp, anti-aliased detail.

## Why it exists
Post-process spatial filters like FXAA cannot fix shimmering sub-pixel specular highlights or thin foliage flickering in motion, and MSAA struggles with deferred shading. Spreading multisampling across time (frames) instead of space solves both cheaply.

## Where the name comes from
Temporal means across time (multiple consecutive frames), rather than sampling extra points within a single frame alone.

## When prompting AI
Ask for a Halton subpixel jitter sequence, per-object motion vectors for reprojection, and neighborhood color clamping (variance clipping) to eliminate ghosting—plus a mild post-TAA sharpening pass if motion looks slightly soft.
