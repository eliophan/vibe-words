---
term: "denoising"
slug: denoising
aliases: ["denoiser", "SVGF", "temporal denoiser", "ray-tracing denoiser"]
fields: [game-design, ai-image-video]
topics: [rendering, post-processing, lighting]
level: intermediate
short_definition: "Filtering statistical grain from low-sample ray-traced or path-traced images using spatial, temporal, or neural passes while preserving sharp edges and textures."
example_prompt: "Add temporal and spatial denoising guided by normals, depth, and motion vectors so 1-ray-per-pixel reflections stay smooth without ghosting behind fast-moving objects."
vague_phrases:
  - "ray-traced shadows and reflections look snowy and full of grain"
  - "clean up noisy path-traced frames without blurring out sharp edges"
  - "smeared ghost trails appear behind moving characters after enabling a temporal filter"
ai_mistake: "An AI applies a plain Gaussian blur to noisy ray-traced output instead of an edge-aware or temporal denoiser, smearing shadows across object silhouettes."
related: [ray-tracing, path-tracing, importance-sampling, ray-traced-shadows]
sources:
  - title: "Blender Manual — Cycles Sampling & Denoising"
    url: "https://docs.blender.org/manual/en/latest/render/cycles/render_settings/sampling.html"
    supports: "Denoising filters Monte Carlo sampling noise from ray-traced renders to produce clean images with far fewer samples per pixel."
  - title: "Wikipedia — Noise reduction"
    url: "https://en.wikipedia.org/wiki/Noise_reduction"
    supports: "Image denoising removes statistical noise while aiming to preserve underlying structural edges and detail."
updated: 2026-12-16
---

## Explanation
Denoising removes the speckled salt-and-pepper grain produced when ray tracing or path tracing fires only a few rays per pixel. Real-time denoisers (such as SVGF) combine samples across previous frames using motion vectors and smooth neighboring pixels only when their depth and surface normals match, keeping crisp edges intact. Think of wiping dust speckles off a photograph with a smart brush that refuses to cross sharp outlines.

## Why it exists
Clean, noise-free path tracing without denoising requires hundreds or thousands of rays per pixel—impossible at 60 FPS. Denoising lets real-time engines trace 1–2 rays per pixel and reconstruct a clean image interactively.

## Where the name comes from
De- (remove) + noise: removing random sampling noise from a rendered signal.

## When prompting AI
Ask for edge-aware denoising guided by G-buffer depth, normals, and motion vectors, and remind the AI to separate diffuse and specular channels before denoising so sharp reflections do not blur into matte walls.
