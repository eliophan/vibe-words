---
term: "draw call batching"
slug: draw-call-batching
aliases: ["draw call", "static batching", "dynamic batching", "bindless rendering"]
fields: [game-design]
topics: [performance, rendering, geometry]
level: intermediate
short_definition: "Combining multiple meshes that share a material into fewer GPU draw commands—reducing CPU driver overhead that otherwise bottlenecks dense 3D scenes."
example_prompt: "Reduce scene draw calls below 300 by enabling static draw call batching on modular walls sharing the trim-sheet atlas and GPU instancing for repeated props."
vague_phrases:
  - "the GPU is mostly idle yet FPS is low because there are thousands of tiny objects"
  - "combine static meshes sharing the same material into fewer GPU draw commands"
  - "too many separate materials and draw calls slowing down the CPU render thread"
ai_mistake: "An AI creates a unique material instance per prop (even just to change a tint color), silently breaking draw call batching across hundreds of identical meshes."
related: [gpu-instancing, texture-atlas, frame-budget, frustum-culling]
sources:
  - title: "Unity Manual — Draw call batching"
    url: "https://docs.unity3d.com/Manual/DrawCallBatching.html"
    supports: "Draw call batching combines compatible meshes that share materials into fewer GPU draw calls to reduce CPU rendering overhead."
updated: 2026-12-16
---

## Explanation
Every time the CPU asks the GPU to draw a mesh with a material, it issues a draw call—which carries CPU validation and state-setup overhead. Draw call batching merges static meshes that share a material into one combined buffer (static batching), groups small moving meshes on the fly (dynamic batching), or uses GPU instancing and bindless resource tables so hundreds of objects draw in a handful of commands. Think of putting twenty letters addressed to the same building into one courier box instead of sending twenty separate delivery trucks.

## Why it exists
A modern GPU can shade millions of triangles effortlessly, yet a few thousand tiny separate draw calls will completely saturate a CPU render thread and cap frame rate even on a flagship graphics card.

## Where the name comes from
A draw call is one CPU-to-GPU command to render geometry; batching means grouping many calls into one batch.

## When prompting AI
Give a target draw-call ceiling (for example, under 200 on mobile or 1,500 on desktop), share materials via texture atlases/trim sheets, and pass per-object color tints via vertex colors or instanced attributes rather than cloning materials.
