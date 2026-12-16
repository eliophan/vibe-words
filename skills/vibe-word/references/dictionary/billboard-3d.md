---
term: "billboard"
slug: billboard-3d
sense: 3D graphics
aliases: ["billboards", "billboarding", "impostors", "octahedral impostors"]
fields: [game-design]
topics: [geometry, performance, 3d-graphics]
level: beginner
short_definition: "A flat 2D textured quad in a 3D scene that faces the camera—or blends multi-angle views (impostors)—to draw distant objects cheaply."
example_prompt: "Use octahedral impostor billboards as LOD3 for pine trees past 120 meters so the distant forest keeps realistic shading and silhouette at two triangles per tree."
vague_phrases:
  - "flat 2D cards that always turn to face the camera in a 3D game"
  - "replace faraway 3D trees with cheap 2-triangle cutouts that still look 3D from any angle"
  - "distant forest trees look like spinning cardboard cutouts"
ai_mistake: "An AI uses a single static camera-facing billboard for close-up trees without blending or multi-angle impostors, making trees visibly spin like cardboard when the camera orbits."
related: [level-of-detail, gpu-instancing, texture-atlas]
sources:
  - title: "Wikipedia — Sprite (computer graphics)"
    url: "https://en.wikipedia.org/wiki/Sprite_(computer_graphics)"
    supports: "Billboarding rotates flat 2D textured sprites in 3D scenes to face the viewer, and multi-angle views allow distant objects to be represented cheaply."
updated: 2026-12-16
---

## Explanation
A billboard is a flat two-triangle rectangle in 3D space that rotates to face the camera so a 2D image—such as smoke puffs, sparks, distant trees, or UI health bars—appears solid from any angle. Advanced versions called octahedral impostors pre-render a 3D object from dozens of angles into a texture atlas and blend between the closest angles as you orbit, keeping realistic lighting and depth at two triangles per object. Think of cardboard theater props on the far back of a stage: from the audience seats they look completely three-dimensional.

## Why it exists
Even simplified 3D tree or crowd meshes cost hundreds of triangles each, which adds up to millions across an open-world horizon. Replacing the farthest LOD tier with camera-facing billboards or multi-angle impostors slashes geometry cost by 100x.

## Where the name comes from
Borrowed from roadside billboards—flat printed signs angled to face approaching viewers.

## When prompting AI
Specify whether you need cylindrical billboarding (rotates only around the vertical Y axis, for trees and lamps) or spherical billboarding (always faces the camera fully, for smoke and sparks), and ask for octahedral impostors if distant 3D objects are viewed from above as well as ground level.
