---
term: "anti-aliasing"
slug: anti-aliasing
aliases: ["MSAA", "FXAA", "SMAA", "multisample anti-aliasing"]
fields: [game-design, frontend-ui]
topics: [rendering, post-processing, performance]
level: beginner
short_definition: "Techniques like MSAA, FXAA, and SMAA that smooth jagged stair-stepped polygon edges ('jaggies') caused by rasterizing diagonal lines onto a square pixel grid."
example_prompt: "Enable 4x MSAA on the forward-rendered WebGL canvas (or SMAA in the deferred post-processing pass) so diagonal railings and wire silhouettes render cleanly without jagged stair-stepping."
vague_phrases:
  - "diagonal edges and thin wires look jagged like tiny staircases"
  - "smooth out pixelated edges on 3D models without blurring the whole image"
  - "choose between MSAA, FXAA, and SMAA for crisp 3D edges"
ai_mistake: "An AI enables heavy 8x MSAA on a deferred renderer (where MSAA does not smooth G-buffer shading) or applies aggressive FXAA that blurs crisp HUD text."
related: [temporal-anti-aliasing, alpha-to-coverage, super-resolution, mipmapping]
sources:
  - title: "LearnOpenGL — Anti Aliasing"
    url: "https://learnopengl.com/Advanced-OpenGL/Anti-Aliasing"
    supports: "Multisample anti-aliasing (MSAA) samples multiple sub-pixel coverage points per pixel to smooth jagged rasterized triangle edges far more efficiently than full supersampling."
updated: 2026-12-16
---

## Explanation
Anti-aliasing removes the jagged stair-stepped edges ("jaggies") that appear whenever smooth diagonal lines or thin wires are drawn onto a grid of square pixels. Hardware MSAA tests multiple sub-pixel points per pixel along triangle edges (great for forward renderers), while post-process methods like FXAA and SMAA detect and blend jagged contrast edges on the finished frame (great for deferred renderers). Think of shading the edge squares of graph paper partially gray so a diagonal line looks smooth from a step back instead of like a staircase.

## Why it exists
A finite grid of pixels cannot represent arbitrary diagonal edges without aliasing—especially in motion, where thin fences and power lines crawl and flicker distractingly. Anti-aliasing restores smooth, stable silhouettes.

## Where the name comes from
From signal processing: aliasing is the distortion caused by undersampling a high-frequency signal (a sharp edge) on a discrete grid; anti-aliasing counters it.

## When prompting AI
Match the method to your pipeline (4x MSAA for forward rendering/VR; SMAA or TAA for deferred rendering), apply post-process AA before drawing crisp UI text, and avoid FXAA if preserving fine texture sharpness matters.
