---
term: "ray tracing"
slug: ray-tracing
aliases: ["hardware ray tracing", "RT reflections", "RTGI", "ray queries", "inline ray tracing"]
fields: [game-design, ai-image-video]
topics: [rendering, lighting, reflections]
level: intermediate
short_definition: "Simulating light by tracing straight rays through 3D scene geometry to compute physically accurate reflections, shadows, refraction, and indirect lighting."
example_prompt: "Enable hardware ray tracing for reflections on glass and puddles while keeping rasterized shading for opaque surfaces, and fall back to reflection probes on GPUs without RT cores."
vague_phrases:
  - "reflections and shadows that work accurately even for objects outside the camera view"
  - "use dedicated RT GPU hardware for accurate glass reflections and indirect light"
  - "replace screen-space hacks with true 3D light-ray intersections"
ai_mistake: "An AI turns on every ray-traced feature (shadows, reflections, GI, translucency) at full resolution simultaneously without a denoiser or raster fallback, dropping frame rates below playable levels."
related: [path-tracing, ray-traced-shadows, bvh, denoising, screen-space-reflections]
sources:
  - title: "Wikipedia — Ray tracing (graphics)"
    url: "https://en.wikipedia.org/wiki/Ray_tracing_(graphics)"
    supports: "Ray tracing traces paths of light through 3D scenes to simulate reflection, refraction, soft shadows, scattering, caustics, and ambient occlusion."
updated: 2026-12-16
---

## Explanation
Ray tracing fires virtual light rays from the camera (or surface points) into a 3D scene to find exact intersections with geometry, producing accurate mirrors, glass refraction, contact shadows, and indirect light even for objects behind the camera. Modern games often use hybrid ray tracing: rasterizing the main image fast, then using hardware ray tracing selectively for reflections, shadows, or global illumination. Think of testing sightlines with a laser pointer inside a room instead of guessing from a flat photograph.

## Why it exists
Screen-space techniques like SSR and SSAO fail whenever a reflected or occluding object leaves the camera's view. Tracing rays against an acceleration structure (BVH) of the actual 3D world removes those blind spots.

## Where the name comes from
Literally tracing the paths of geometric light rays as they intersect and bounce off surfaces in a scene.

## When prompting AI
Specify exactly which passes should use ray tracing (for example, reflections and shadows only, or RTGI), cap bounce depth and rays per pixel, pair with denoising, and keep a rasterized fallback for non-RT hardware.
