---
term: "tone mapping"
slug: tone-mapping
aliases: ["ACES", "filmic tone curve", "AgX", "tone mapper"]
fields: [game-design, ai-image-video]
topics: [post-processing, color, rendering]
level: intermediate
short_definition: "Compressing high-dynamic-range scene brightness into displayable 0–1 monitor values using a filmic curve such as ACES or AgX so highlights roll off smoothly."
example_prompt: "Apply ACES Filmic (or AgX) tone mapping after HDR lighting and bloom so intense fire and sunlight desaturate gently toward white instead of clipping into harsh neon yellow."
vague_phrases:
  - "bright highlights clip harshly and turn ugly neon yellow or magenta"
  - "give the 3D renderer a cinematic filmic highlight roll-off"
  - "map unbounded HDR light values cleanly onto a normal monitor"
ai_mistake: "An AI skips tone mapping or uses linear clamping, causing bright colored lights to clip abruptly into flat primary-color patches."
related: [hdr-rendering, color-grading, bloom, auto-exposure]
sources:
  - title: "LearnOpenGL — HDR (Tone mapping)"
    url: "https://learnopengl.com/Advanced-Lighting/HDR"
    supports: "Tone mapping converts wide-range HDR color values into displayable LDR values while preserving shadow and highlight detail."
updated: 2026-12-16
---

## Explanation
Tone mapping takes the unbounded floating-point brightness values from HDR rendering and compresses them into the `0.0–1.0` range a monitor can display, using an S-shaped filmic curve (such as ACES Filmic or AgX). Instead of abruptly slamming bright highlights into flat white or garish clipped colors, filmic tone mappers roll off highlights smoothly and gently desaturate intense light just like camera film. Think of fitting a loud symphony onto a living-room speaker with a gentle mastering limiter so crescendos feel powerful without distorting.

## Why it exists
Without tone mapping, any HDR pixel above `1.0` simply clips—destroying cloud texture, sunset gradients, and fire detail. Choosing a good tone mapper (ACES or AgX) is one of the fastest ways to make a 3D scene stop looking raw and digital.

## Where the name comes from
Borrowed from photography and printmaking: mapping the scene's wide tonal range (from deepest shadow to brightest highlight) onto the limited tonal range of paper or a screen.

## When prompting AI
Name the specific tone mapper you want (`ACESFilmic` for crisp cinema contrast, `AgX` to avoid hue skew on bright saturated neon/fire, or `Reinhard` for a simple lightweight baseline) and apply it before sRGB gamma encoding and UI overlays.
