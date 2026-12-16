---
term: "BVH"
slug: bvh
aliases: ["bounding volume hierarchy", "TLAS", "BLAS", "acceleration structure"]
fields: [game-design]
topics: [rendering, performance, geometry]
level: advanced
short_definition: "A tree of nested bounding boxes wrapping 3D geometry so ray tracers and collision checks skip empty space instead of testing every triangle."
example_prompt: "Refit the dynamic character BLAS and rebuild the scene TLAS each frame in the BVH acceleration structure so ray-traced reflections track moving meshes without stalling the GPU."
vague_phrases:
  - "the spatial tree structure that makes ray tracing fast on millions of triangles"
  - "animated characters leave ghost reflections because the ray-tracing acceleration structure was not updated"
  - "nested bounding boxes used to speed up ray and collision intersections"
ai_mistake: "An AI forgets to update or refit the BVH for animated or newly spawned meshes, leaving ray-traced shadows and reflections frozen at the mesh's initial pose."
related: [ray-tracing, frustum-culling, occlusion-culling]
sources:
  - title: "Wikipedia — Bounding volume hierarchy"
    url: "https://en.wikipedia.org/wiki/Bounding_volume_hierarchy"
    supports: "A bounding volume hierarchy (BVH) wraps geometric objects as leaf nodes inside nested bounding volumes in a tree structure to accelerate intersection tests."
updated: 2026-12-16
---

## Explanation
A bounding volume hierarchy (BVH) groups nearby triangles and objects inside nested invisible boxes arranged like a tree—a top-level acceleration structure (TLAS) for scene instances and bottom-level structures (BLAS) for individual meshes. When a ray enters the scene, it tests the outer box first; if the ray misses the box, it skips thousands of triangles inside in one check. Think of looking for a book in a library by checking building, floor, aisle, and shelf labels instead of reading every spine one by one.

## Why it exists
A modern 3D scene has millions of triangles, and ray tracing fires millions of rays per frame. Testing every ray against every triangle would take minutes per frame; a BVH shrinks intersection work from linear to logarithmic time.

## Where the name comes from
BVH is an acronym for Bounding Volume Hierarchy—a tree hierarchy of enclosing (bounding) volumes.

## When prompting AI
Mention whether geometry is static (build BLAS once) or skinned/moving (refit BLAS and rebuild TLAS per frame), and ask the AI to exclude tiny or transparent particle meshes that bloat BVH traversal cost.
