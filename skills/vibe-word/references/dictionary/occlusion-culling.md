---
term: "occlusion culling"
slug: occlusion-culling
aliases: ["Hi-Z occlusion", "hierarchical Z-buffer", "portal culling"]
fields: [game-design]
topics: [performance, rendering, geometry]
level: intermediate
short_definition: "Skipping draw calls for 3D objects that are inside the camera's view frustum but completely hidden behind solid walls, hills, or closer structures."
example_prompt: "Enable occlusion culling in the dense city level using precomputed occluders for building shells (or Hi-Z GPU occlusion) so interior furniture behind closed walls is not rendered."
vague_phrases:
  - "the game still renders rooms and buildings hidden behind a solid wall right in front of me"
  - "frame rate drops in indoor corridors because objects in the next room are still being drawn"
  - "skip drawing objects completely blocked by closer buildings or terrain"
ai_mistake: "An AI marks transparent windows or thin foliage as occluders, causing objects visible through glass or leaves to vanish unpredictably."
related: [frustum-culling, virtual-geometry, bvh]
sources:
  - title: "Unity Manual — Occlusion Culling"
    url: "https://docs.unity3d.com/Manual/OcclusionCulling.html"
    supports: "Occlusion culling disables rendering of objects that are within the camera's view frustum but completely obscured by other opaque geometry."
  - title: "Wikipedia — Hidden-surface determination"
    url: "https://en.wikipedia.org/wiki/Hidden-surface_determination"
    supports: "Occlusion culling eliminates hidden geometry blocked by closer surfaces before full shading."
updated: 2026-12-16
---

## Explanation
Occlusion culling detects when a solid opaque surface—like a brick wall, mountain ridge, or skyscraper—completely blocks objects standing behind it, and skips drawing those hidden objects altogether. Engines implement it either by pre-baking visibility cells, placing doorway portals, or testing object bounding boxes on the GPU against a downsampled depth pyramid (Hi-Z occlusion). Think of standing in front of a closed stage curtain: there is no reason to dress or light the actors behind the curtain until it opens.

## Why it exists
Frustum culling only skips what is outside the camera cone; in dense cities or multi-room interiors, thousands of props sit directly in front of the camera yet behind solid walls. Skipping hidden geometry eliminates huge draw-call and overdraw waste.

## Where the name comes from
Occlusion means blocking from view, and culling means discarding items before rendering them.

## When prompting AI
Mark only large, fully opaque walls, terrain, and building shells as occluders (never glass or fences), and specify whether you want baked visibility data (static levels) or GPU Hi-Z occlusion culling (dynamic worlds).
