---
term: "decal"
slug: decal
aliases: ["decals", "deferred decals", "mesh decals", "weathering", "edge wear"]
fields: [game-design]
topics: [materials, rendering, world-building]
level: beginner
short_definition: "A lightweight material projected or layered onto existing 3D surfaces—such as puddles, cracks, graffiti, or scorch marks—to add local detail and break up repetition."
example_prompt: "Project deferred decals for oil stains, wall cracks, and rain puddles onto the modular street meshes, affecting albedo and roughness only so underlying brick normals still show through."
vague_phrases:
  - "stamp bullet holes, dirt, puddles, or posters onto walls without editing the wall mesh"
  - "modular tiled floors look too clean and repetitive"
  - "layer cracks, moss, and grime on top of existing 3D surfaces"
ai_mistake: "An AI places flat textured quads slightly above a wall without depth offset or decal projection, causing z-fighting flicker or floating stickers on curved surfaces."
related: [deferred-rendering, roughness-map, normal-map, texture-atlas]
sources:
  - title: "Unity URP Manual — Decal Renderer Feature"
    url: "https://docs.unity3d.com/Packages/com.unity.render-pipelines.universal@14.0/manual/renderer-feature-decal.html"
    supports: "Decals project specific materials onto other scene objects, wrapping around meshes and interacting with scene lighting to add surface detail and hide repetition."
updated: 2026-12-16
---

## Explanation
A decal projects a small material—like a puddle, crack, poster, footprint, moss patch, or bullet hole—directly onto whatever 3D geometry lies inside its bounding box, wrapping cleanly over corners and curves while picking up the scene's lighting. Think of pressing a transfer sticker onto a painted mug: it conforms to the curve of the surface without needing to repaint or reshape the mug itself.

## Why it exists
Modular environments reuse the same wall and floor meshes dozens of times to save memory and production time, which quickly looks sterile and repetitive. Decals let you layer unique weathering, grime, puddles, and story details anywhere without creating unique textures for every wall.

## Where the name comes from
Borrowed from *decalcomania*—the physical transfer-sticker technique of transferring a design from paper onto another surface.

## When prompting AI
Specify which PBR channels the decal should modify (for example, albedo and roughness for a wet puddle, or normal + albedo for a plaster crack), set a fade distance and sort order, and ask for deferred decals or polygon-offset mesh decals to avoid z-fighting.
