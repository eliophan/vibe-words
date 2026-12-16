---
term: "screen-space reflections"
slug: screen-space-reflections
aliases: ["SSR (graphics)", "Hi-Z SSR", "stochastic SSR", "hybrid reflections"]
fields: [game-design]
topics: [rendering, reflections, shaders]
level: intermediate
short_definition: "A real-time technique that ray-marches the rendered screen's depth and color buffers to compute dynamic reflections without full 3D ray tracing."
example_prompt: "Enable screen-space reflections on the wet asphalt with roughness fading above 0.45 and a reflection probe fallback so off-screen objects do not leave black reflection voids."
vague_phrases:
  - "reflections in puddles disappear whenever the reflected object goes off-screen"
  - "cheap real-time reflections on shiny floors without hardware ray tracing"
  - "reflections break at the edges of the screen when I look down"
ai_mistake: "An AI enables SSR without a cubemap or reflection probe fallback, causing ugly black cutoffs wherever a reflection ray leaves the camera view."
related: [reflection-probe, planar-reflections, ray-tracing, deferred-rendering]
sources:
  - title: "Unity HDRP Manual — Screen Space Reflection"
    url: "https://docs.unity3d.com/Packages/com.unity.render-pipelines.high-definition@14.0/manual/Override-Screen-Space-Reflection.html"
    supports: "Screen Space Reflection (SSR) uses the screen's depth and color buffers to calculate real-time reflections."
updated: 2026-12-16
---

## Explanation
Screen-space reflections (SSR) trace reflected rays across the 2D depth and color buffers that the GPU already rendered for the current frame. Because it only inspects what is already on screen, it produces crisp, dynamic reflections of moving characters and lights at a fraction of ray-tracing cost, though anything hidden behind another object or outside the camera frame must fall back to a reflection probe. Think of painting a puddle's reflection by copying only what is already visible in a photograph—it looks sharp until you need to reflect something standing behind the photographer.

## Why it exists
Static cubemap probes cannot reflect moving characters or changing lights accurately, and full ray-traced reflections are too costly on many GPUs. Reusing the rendered screen buffers gives dynamic local reflections cheaply, especially on wet streets, polished floors, and glossy props.

## Where the name comes from
Screen-space means the calculation operates solely on 2D screen-pixel buffers rather than full 3D world geometry.

## When prompting AI
Ask for SSR paired with a reflection probe or ray-traced fallback (hybrid reflections) at screen edges, set a roughness cutoff so matte surfaces skip the pass, and mention Hi-Z (hierarchical depth) stepping if you need faster ray marching.
