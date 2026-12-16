---
term: "shader caching"
slug: shader-caching
aliases: ["PSO precaching", "pipeline state object", "shader compilation stutter"]
fields: [game-design]
topics: [performance, shaders, rendering]
level: intermediate
short_definition: "Pre-compiling GPU shaders and pipeline state objects (PSOs) before gameplay begins—and saving them on disk—so new effects never cause sudden traversal freezes."
example_prompt: "Enable shader caching and PSO precaching during the initial loading screen so first-time explosions, new biomes, and boss VFX never trigger shader compilation stutter during gameplay."
vague_phrases:
  - "the game freezes for half a second the very first time an explosion or new enemy appears, then runs smoothly afterward"
  - "eliminate first-time shader compile hitches during gameplay"
  - "pre-compile GPU pipeline states on startup and cache them to disk"
ai_mistake: "An AI compiles custom shader permutations lazily the first frame an effect enters the camera frustum, causing jarring 200–500ms stutters during combat."
related: [frame-budget, draw-call-batching, world-streaming]
sources:
  - title: "Unreal Engine Documentation — PSO Precaching"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine"
    supports: "Precaching Pipeline State Objects (PSOs) compiles shader and render-state combinations ahead of first use to eliminate runtime compilation hitches."
updated: 2026-12-16
---

## Explanation
Modern graphics APIs (DirectX 12, Vulkan, Metal) must compile each unique combination of shader code, blend mode, and render target format into a hardware-specific Pipeline State Object (PSO) for the user's exact GPU and driver. Shader caching / PSO precaching compiles those combinations ahead of time—on a loading screen or background threads—and stores them on disk so gameplay never stalls the first time an explosion or new material appears. Think of warming up and tuning every instrument backstage before the curtain rises instead of pausing the concert mid-song.

## Why it exists
Compiling a complex PBR or VFX shader on the main thread takes tens to hundreds of milliseconds, shattering a 16.6 ms frame budget into an unmistakable "shader compilation stutter" on first sight.

## Where the name comes from
Shader refers to the GPU program being compiled, and caching means storing the compiled binary (and PSOs) ahead of time for instant reuse.

## When prompting AI
Ask to warm up and precache shader permutations during boot/loading screens, strip unused shader variants to shrink compile counts, and fall back to a simple default shader asynchronously if a rare PSO is not ready yet.
