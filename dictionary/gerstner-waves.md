---
term: "Gerstner waves"
slug: gerstner-waves
aliases: ["FFT ocean", "ocean wave simulation", "trochoidal waves"]
fields: [game-design]
topics: [water, shaders, 3d-graphics]
level: intermediate
short_definition: "A mathematical ocean wave model that displaces water vertices both vertically and horizontally to form realistic sharp crests and wide, flat troughs."
example_prompt: "Animate the ocean surface in the vertex shader using 4 layered Gerstner waves with differing directions, wavelengths, and steepness capped below 1.0 so crests never fold into self-intersecting loops."
vague_phrases:
  - "sine-wave water looks like smooth rolling hills instead of real sharp ocean waves"
  - "realistic moving ocean swells with sharp crests and wide troughs"
  - "animate a 3D sea surface in the vertex shader so boats can sample wave height"
ai_mistake: "An AI sums plain vertical sine waves or sets combined Gerstner steepness above 1.0, producing either soft plastic ripples or inverted, self-intersecting wave peaks."
related: [refraction, water-caustics, fresnel-effect, flow-map]
sources:
  - title: "Wikipedia — Trochoidal wave"
    url: "https://en.wikipedia.org/wiki/Trochoidal_wave"
    supports: "A trochoidal or Gerstner wave is an exact solution for periodic surface gravity waves, producing sharper crests and broader troughs than simple sine waves."
updated: 2026-12-16
---

## Explanation
Gerstner waves move each point on a water mesh in a small circular orbit—shifting vertices horizontally as well as up and down—to create pinched, sharp wave crests and broad, gentle troughs that match real ocean swells. Layering four to eight waves at different angles and wavelengths (or using FFT ocean synthesis for open seas) creates convincing, non-repeating ocean motion whose exact height can also be queried on the CPU for floating boats. Think of watching a floating cork bob in a small circle as a wave passes, rather than moving straight up and down like a piston.

## Why it exists
Simple vertical sine waves produce rounded, symmetrical humps that look like wavy plastic rather than real water. Horizontal pinching restores authentic ocean silhouettes while staying fast enough to compute in a vertex shader.

## Where the name comes from
Named after physicist František Josef Gerstner, who derived the trochoidal wave solution in fluid dynamics.

## When prompting AI
Ask for 4–6 layered Gerstner waves with normalized total steepness (preventing loops), recomputed analytical normals and tangents for accurate specular highlights, and a matching CPU height function if boats or floating props need buoyancy.
