---
term: "deferred rendering"
slug: deferred-rendering
aliases: ["deferred shading", "G-buffer", "clustered lighting", "tiled lighting"]
fields: [game-design]
topics: [rendering, lighting, performance]
level: advanced
short_definition: "A rendering pipeline that writes visible surface properties into screen-space buffers first, then computes lighting per visible pixel in a second pass."
example_prompt: "Switch the night city scene to deferred rendering so we can run 150 dynamic streetlights and neon signs without multiplying shader passes per mesh."
vague_phrases:
  - "frame rate tanks as soon as I add more than ten dynamic lights"
  - "separate geometry drawing from lighting calculations using a G-buffer"
  - "render lots of point lights efficiently in a 3D scene"
ai_mistake: "An AI switches a scene to deferred rendering without accounting for transparent materials like glass or water, which still need a separate forward pass."
related: [lighting, ssao, decal]
sources:
  - title: "LearnOpenGL — Deferred Shading"
    url: "https://learnopengl.com/Advanced-Lighting/Deferred-Shading"
    supports: "Deferred shading renders geometry attributes (position, albedo, normals, specular) into a G-buffer first, then performs lighting calculations per visible screen pixel in a later pass."
updated: 2026-12-16
---

## Explanation
Deferred rendering splits drawing a frame into two stages: first, the GPU draws all opaque geometry and records each visible pixel's position, color, normal, and material values into a set of textures called the G-buffer; second, it loops over lights and shades only the pixels that actually appear on screen. Think of sorting all visible items on a desk before turning on the lamps, instead of lighting every item hidden underneath a pile first.

## Why it exists
In traditional forward rendering, every object may have to evaluate every nearby light, even for pixels that end up hidden behind closer objects (overdraw). Decoupling geometry complexity from light count lets scenes run dozens or hundreds of dynamic lights efficiently.

## Where the name comes from
Deferred means postponed: the expensive lighting math is deferred until after visible surface geometry has been resolved into the G-buffer.

## When prompting AI
State how many dynamic lights you need and whether you have transparent surfaces or MSAA requirements, since deferred pipelines require a forward pass for transparency and typically pair with post-process anti-aliasing.
