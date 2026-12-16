---
term: "motion vectors"
slug: motion-vectors
aliases: ["velocity buffer", "per-object motion blur", "motion vector pass"]
fields: [game-design]
topics: [rendering, post-processing, animation]
level: intermediate
short_definition: "A screen-space buffer recording each pixel's 2D displacement between the previous and current frame so TAA, upscalers, denoisers, and motion blur track movement accurately."
example_prompt: "Output per-object and camera motion vectors into a 16-bit RG velocity buffer—including skinned character vertices and vertex-wind foliage—so TAA and per-object motion blur do not ghost."
vague_phrases:
  - "TAA and upscalers leave blurry ghost trails behind animated characters and spinning wheels"
  - "track how far every pixel moved since the last frame for motion blur and denoising"
  - "camera motion blur works but moving enemies still streak or ghost"
ai_mistake: "An AI computes motion vectors from camera movement only and ignores moving or vertex-animated meshes, causing ghosting trails behind characters, vehicles, and swaying grass."
related: [temporal-anti-aliasing, motion-blur, super-resolution, denoising]
sources:
  - title: "Wikipedia — Motion vector"
    url: "https://en.wikipedia.org/wiki/Motion_vector"
    supports: "A motion vector represents the 2D displacement of a point or pixel from one frame to the next, enabling temporal reconstruction and motion effects."
updated: 2026-12-16
---

## Explanation
Motion vectors store a 2D arrow (`dx, dy`) for every pixel on screen telling post-processing passes exactly where that surface point was on the previous frame—combining both camera rotation/movement and each object's own transform or vertex animation. Temporal anti-aliasing, DLSS/FSR/TSR upscalers, ray-tracing denoisers, and per-object motion blur all depend on this velocity buffer to match pixels cleanly across frames. Think of drawing tiny speed-lines from each pixel's last position to its new one so every temporal filter knows what moved and what stayed still.

## Why it exists
Without accurate per-object motion vectors, temporal filters assume moving characters stayed at the same screen coordinate and blend them with the background behind them, creating smeary ghost trails and broken motion blur.

## Where the name comes from
Motion describes frame-to-frame movement, and vector is the 2D `(dx, dy)` screen-space displacement stored per pixel.

## When prompting AI
Ask for both camera and per-object motion vectors (storing previous-frame model matrices or previous-frame vertex positions for skinned/wind-animated meshes) and ensure teleporting cameras reset temporal history for one frame.
