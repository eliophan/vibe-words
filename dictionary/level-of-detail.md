---
term: "level of detail"
slug: level-of-detail
aliases: ["LOD", "HLOD", "hierarchical LOD", "mesh simplification"]
fields: [game-design]
topics: [geometry, performance, 3d-graphics]
level: beginner
short_definition: "Swapping 3D meshes for simpler, lower-polygon versions as they move farther from the camera so GPU vertex cost stays within budget."
example_prompt: "Generate 4 level of detail (LOD0–LOD3) meshes for the pine tree asset with screen-size thresholds and dithered cross-fading so distant forests do not pop visibly as the player approaches."
vague_phrases:
  - "the frame rate drops whenever the camera looks across the whole city or forest"
  - "trees and buildings visibly pop into higher detail as I walk closer"
  - "use simpler 3D models for faraway objects automatically"
ai_mistake: "An AI renders full high-polygon hero meshes at every distance or switches LOD tiers abruptly without cross-fading, causing distracting pop-in."
related: [virtual-geometry, billboard-3d, mipmapping, frustum-culling]
sources:
  - title: "Wikipedia — Level of detail (computer graphics)"
    url: "https://en.wikipedia.org/wiki/Level_of_detail_(computer_graphics)"
    supports: "Level of detail (LOD) adjusts the geometric complexity of a 3D model representation based on viewing distance or screen importance to save computation."
updated: 2026-12-16
---

## Explanation
Level of detail (LOD) stores multiple versions of a 3D asset—from a detailed close-up mesh (LOD0) down to simplified low-polygon silhouettes (LOD2, LOD3)—and automatically picks the version that matches how many pixels the object covers on screen. Hierarchical LOD (HLOD) goes further by merging entire distant city blocks or groves into one lightweight proxy mesh. Think of reading a road map: zoomed in you see every driveway, zoomed out you see only highways.

## Why it exists
Rendering a 50,000-triangle tree when it occupies only 12 pixels on the horizon wastes massive GPU vertex and overdraw work, and sub-pixel triangles actually shimmer worse than simpler geometry. Reducing complexity with distance keeps frame rates steady across large worlds.

## Where the name comes from
Literally the tier ("level") of geometric detail selected for an object at a given viewing distance.

## When prompting AI
Specify screen-size percentage thresholds (rather than fixed meter distances, so different FOVs behave well), ask for dithered LOD cross-fade transitions to hide pop-in, and consider HLOD proxies for distant clusters of buildings.
