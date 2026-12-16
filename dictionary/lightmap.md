---
term: "lightmap"
slug: lightmap
aliases: ["lightmaps", "lightmapping", "baked lighting"]
fields: [game-design]
topics: [lighting, rendering, performance]
level: intermediate
short_definition: "A precomputed texture storing surface brightness and bounce light for static 3D geometry so the game avoids expensive lighting math at runtime."
example_prompt: "Set up lightmap baking for the static corridor meshes with non-overlapping lightmap UVs and a 20 texels-per-meter resolution so indirect lighting runs at 60 FPS on mid-range GPUs."
vague_phrases:
  - "pre-calculate the room lighting ahead of time so the game runs faster"
  - "save shadows and bounce light into a texture for static walls"
  - "bake lighting onto level geometry"
ai_mistake: "An AI leaves every static level light set to real-time dynamic lighting or forgets to generate non-overlapping lightmap UVs, causing dark seams and frame drops."
related: [global-illumination, light-probe, ambient-occlusion]
sources:
  - title: "Unity Manual — Lightmapping"
    url: "https://docs.unity3d.com/Manual/Lightmapping.html"
    supports: "Lightmapping precalculates brightness and indirect lighting on static surfaces before runtime and stores the result in lightmap textures."
updated: 2026-12-16
---

## Explanation
A lightmap is a texture generated ahead of time ("baked") that records how much direct and bounced light lands on every spot of a static 3D surface. At runtime, the GPU simply reads that texture instead of tracing bounce rays every frame. Think of painting the sunlit patches and soft shadows directly onto a theatrical backdrop before the play begins, rather than shining twenty spotlights during the show.

## Why it exists
Computing multi-bounce indirect lighting per pixel every frame is expensive, especially on mobile or mid-range GPUs. Because walls, floors, and buildings rarely move during gameplay, precomputing their lighting once at build time delivers rich bounce light at a fraction of the runtime cost.

## Where the name comes from
Light refers to the stored illumination data, and map is the graphics term for a 2D texture mapped onto 3D geometry.

## When prompting AI
Specify which meshes are static, ask for clean non-overlapping lightmap UVs and a target texel density, and pair lightmaps with light probes so moving characters still receive matching indirect light.
