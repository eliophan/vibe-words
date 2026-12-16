---
term: "vertex wind"
slug: vertex-wind
aliases: ["foliage wind animation", "pivot painter", "vertex animation"]
fields: [game-design]
topics: [foliage, shaders, animation]
level: intermediate
short_definition: "Animating trees, grass, and banners directly in the GPU vertex shader using world-space wind waves and vertex-color weights instead of expensive skeletal bones."
example_prompt: "Animate the forest trees and grass with vertex wind driven by a shared world-space wind vector, weighting trunk sway by red vertex color and leaf flutter by green vertex color so roots stay pinned to the ground."
vague_phrases:
  - "make thousands of grass blades and tree branches sway in the wind without killing FPS"
  - "trees float off the ground when I add sine-wave movement to the shader"
  - "lightweight GPU wind shader for foliage instead of rigging bones on every plant"
ai_mistake: "An AI displaces every vertex equally with a sine wave, detaching tree trunks and grass roots from the terrain instead of masking displacement to zero at the base."
related: [gpu-instancing, procedural-scattering, billboard-3d]
sources:
  - title: "LearnOpenGL — Shaders"
    url: "https://learnopengl.com/Getting-started/Shaders"
    supports: "Vertex shaders run per vertex on the GPU to transform vertex positions dynamically each frame using uniforms and per-vertex attributes."
updated: 2026-12-16
---

## Explanation
Vertex wind offsets the 3D positions of foliage vertices inside the GPU vertex shader using layered sine or noise waves driven by time and wind direction. Vertex colors (or baked branch-pivot textures like Pivot Painter) lock the base of each trunk or grass blade to zero movement while letting branch tips and leaves sway freely. Think of bending flexible reeds planted in mud: the roots never budge, the stems sway slowly in big waves, and the tips flutter rapidly in gusts.

## Why it exists
Rigging and updating skeletal bones on 50,000 grass blades and trees on the CPU is impossible in real time. Moving the motion into a few lines of GPU vertex math animates an entire swaying forest inside a single instanced draw call.

## Where the name comes from
Vertex names the GPU shader stage operating on mesh corners, and wind describes the environmental sway being simulated.

## When prompting AI
Ask for world-space noise phases so neighboring trees do not sway in robotic lockstep, mask displacement to 0 at `y = 0` (or via vertex color) so roots stay grounded, and remind the AI to output accurate motion vectors so TAA does not ghost moving leaves.
