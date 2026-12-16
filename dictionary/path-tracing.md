---
term: "path tracing"
slug: path-tracing
aliases: ["Monte Carlo path tracing", "caustics", "unbiased rendering"]
fields: [game-design, ai-image-video]
topics: [rendering, lighting, 3d-graphics]
level: advanced
short_definition: "A Monte Carlo ray-tracing method that simulates multi-bounce light paths across every surface interaction to produce unified, physically accurate illumination."
example_prompt: "Render the product turntable with path tracing at 64 samples per pixel, max 6 bounces, and denoising enabled so glass caustics, reflections, and soft indirect shadows converge cleanly."
vague_phrases:
  - "render full photorealistic lighting with every bounce, reflection, and shadow unified"
  - "offline-quality multi-bounce ray tracing for trailers or photo mode"
  - "light bending through glass onto the table with true multi-bounce indirect illumination"
ai_mistake: "An AI enables real-time path tracing with dozens of samples per pixel on mid-range GPUs without aggressive temporal denoising or upscaling, causing severe lag or heavy grain."
related: [ray-tracing, global-illumination, denoising, importance-sampling]
sources:
  - title: "Wikipedia — Path tracing"
    url: "https://en.wikipedia.org/wiki/Path_tracing"
    supports: "Path tracing is a Monte Carlo graphics method that integrates multi-bounce light paths to render global illumination, soft shadows, reflections, and caustics in one unified algorithm."
updated: 2026-12-16
---

## Explanation
Path tracing extends ray tracing by firing randomized rays that bounce repeatedly from surface to surface—collecting direct light, diffuse bounce light, glossy reflections, glass refraction, and caustics inside one single physical simulation. Because random sampling starts out grainy, it averages many samples per pixel (or uses a temporal denoiser in real-time games) until the image converges. Think of filming a dim room with a camera shutter left open: at first the picture looks snowy, and as more photons arrive every subtle bounce and shadow settles into crystal clarity.

## Why it exists
Traditional real-time graphics stack dozens of separate approximations (shadow maps, SSR, SSAO, light probes) that often disagree with each other. Path tracing replaces those approximations with one unified light-transport equation when hardware budget or offline render time allows.

## Where the name comes from
Path refers to the complete multi-bounce chain of segments a light ray follows between the camera and light sources.

## When prompting AI
State whether you are targeting offline/photo-mode rendering or real-time path tracing, give an explicit bounce limit and sample budget, and pair low-sample renders with importance sampling and a denoiser.
