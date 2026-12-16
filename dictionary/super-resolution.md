---
term: "super resolution"
slug: super-resolution
aliases: ["TSR", "DLSS", "FSR", "XeSS", "dynamic resolution", "frame generation"]
fields: [game-design, ai-image-video]
topics: [rendering, performance, post-processing]
level: intermediate
short_definition: "Rendering 3D frames at a lower internal resolution and temporally reconstructing a sharp high-resolution output—via TSR, DLSS, FSR, or XeSS—to boost frame rate."
example_prompt: "Integrate temporal super resolution (FSR/DLSS/TSR) with dynamic resolution scaling targeting 60 FPS, feeding unjittered depth and motion vectors and keeping HUD rendering at native 4K."
vague_phrases:
  - "render the 3D scene at 1080p internally and reconstruct a sharp 4K image for higher FPS"
  - "scale internal render resolution down automatically during heavy combat without making UI blurry"
  - "integrate DLSS, FSR, XeSS, or Unreal TSR into a game renderer"
ai_mistake: "An AI scales the entire canvas including UI text down to lower resolution instead of running super resolution on the 3D scene pass and compositing crisp native-resolution UI afterward."
related: [temporal-anti-aliasing, motion-vectors, upscaling, anti-aliasing]
sources:
  - title: "Wikipedia — Deep Learning Super Sampling"
    url: "https://en.wikipedia.org/wiki/Deep_Learning_Super_Sampling"
    supports: "Real-time super-resolution technologies render 3D frames at a lower internal resolution and reconstruct higher-resolution output using temporal motion data or neural models to boost performance."
updated: 2026-12-16
---

## Explanation
Super resolution (such as NVIDIA DLSS, AMD FSR, Intel XeSS, and Unreal TSR) renders expensive 3D lighting and shading at a lower internal resolution—say 67% or 50% scale—and reconstructs a crisp native-resolution image using subpixel jitter, depth, motion vectors, and temporal or neural reconstruction. Paired with dynamic resolution scaling, the engine smoothly lowers internal pixel count during heavy effects so frame rate stays locked. Think of painting the heavy lighting on a smaller canvas and letting a detail-restoring compositor sharpen every edge up to 4K before laying crisp text on top.

## Why it exists
Native 4K rendering with global illumination and ray tracing requires shading over 8 million pixels per frame—far beyond most GPUs at 60+ FPS. Temporal super resolution delivers near-native sharpness at half the pixel shading cost.

## Where the name comes from
Super-resolution comes from imaging science: reconstructing a higher-resolution image from lower-resolution observations.

## When prompting AI
Ask to run super resolution strictly on the 3D scene pass (compositing UI/HUD afterward at native resolution), provide accurate depth, exposure, and per-object motion vectors, and apply negative mipmap LOD bias so textures stay crisp at lower internal resolution.
