---
term: "frustum culling"
slug: frustum-culling
aliases: ["view frustum culling", "distance culling"]
fields: [game-design]
topics: [performance, rendering, geometry]
level: beginner
short_definition: "Skipping draw calls for 3D objects whose bounding volumes lie completely outside the camera's visible pyramid (view frustum) or beyond a maximum draw distance."
example_prompt: "Enable frustum culling per chunk using axis-aligned bounding boxes and add a 150-meter distance culling cutoff for small clutter props so off-camera geometry is never sent to the GPU."
vague_phrases:
  - "stop the game from drawing objects behind the camera"
  - "skip rendering props that are outside the player's field of view or too far away"
  - "objects suddenly disappear at the edge of the screen because their bounding box is wrong"
ai_mistake: "An AI forgets to update an animated or vertex-displaced mesh's bounding box, causing frustum culling to pop the object out of view while it is still partially on screen."
related: [occlusion-culling, level-of-detail, bvh, gpu-instancing]
sources:
  - title: "Wikipedia — Hidden-surface determination"
    url: "https://en.wikipedia.org/wiki/Hidden-surface_determination"
    supports: "Viewing-frustum culling discards objects outside the camera's visible viewing pyramid before rasterization."
updated: 2026-12-16
---

## Explanation
Frustum culling tests every object's simple bounding box or sphere against the six planes of the camera's truncated pyramid of vision (the view frustum) before submitting it to the GPU. Anything completely behind the camera, off to the sides, or past the far clip plane is skipped outright. Think of a spotlight cone in a dark warehouse: you only bother loading props that sit inside the beam of light, ignoring everything behind you.

## Why it exists
A 3D world surrounds the player in 360 degrees, yet the camera only sees roughly a 60–90 degree cone at any moment. Without culling, the engine wastes up to 75% of its draw calls and vertex shading on geometry that will never touch a single screen pixel.

## Where the name comes from
In geometry, a frustum is a pyramid with its top sliced off—the exact shape of a perspective camera's visible region between its near and far clip planes—and culling means removing unwanted items.

## When prompting AI
Ask for bounding-box frustum culling grouped spatially (by chunk or BVH), pair it with distance culling for tiny clutter props, and remind the AI to expand bounding boxes on meshes that move via vertex shaders so they do not pop out at screen edges.
