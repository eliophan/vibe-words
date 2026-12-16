---
term: "displacement mapping"
slug: displacement-mapping
aliases: ["height map", "tessellation", "micro-displacement", "displacement map"]
fields: [game-design, ai-image-video]
topics: [materials, geometry, 3d-graphics]
level: intermediate
short_definition: "Moving actual 3D mesh vertices along their normals using a grayscale height texture so silhouettes, self-shadows, and depth genuinely change."
example_prompt: "Use displacement mapping with distance-based tessellation on the cobblestone road so stones physically protrude along the silhouette near the camera while staying flat past 20 meters."
vague_phrases:
  - "the normal map looks bumpy head-on but the edge of the rock is still a flat straight line"
  - "push real geometry out of a flat plane using a height map"
  - "subdivide the mesh dynamically so stone bricks actually stick out in 3D"
ai_mistake: "An AI applies a height map to a low-polygon plane without subdividing or tessellating the mesh, resulting in jagged spikes or no visible displacement."
related: [normal-map, parallax-occlusion-mapping, pbr]
sources:
  - title: "Blender Manual — Displacement"
    url: "https://docs.blender.org/manual/en/latest/render/materials/components/displacement.html"
    supports: "Displacement uses a height value or texture to move actual mesh surface geometry, changing silhouettes and shadows, unlike bump or normal mapping which only alters shading."
  - title: "LearnOpenGL — Parallax Mapping (Heightmaps)"
    url: "https://learnopengl.com/Advanced-Lighting/Parallax-Mapping"
    supports: "Displacing vertices with a heightmap requires dense triangle subdivision to look smooth."
updated: 2026-12-16
---

## Explanation
Displacement mapping reads a grayscale height map and physically shifts the vertices of a 3D mesh outward or inward along their normals, often paired with GPU tessellation to add extra triangles where needed. Unlike a normal map, displacement truly alters the 3D silhouette, casts real self-shadows, and holds up at grazing camera angles. Think of stamping a real 3D relief into clay rather than painting shading onto a flat sheet of paper.

## Why it exists
Normal maps only fake lighting angles—as soon as you look along the edge of a brick wall or rocky cliff, the silhouette betrays a ruler-straight flat plane. Displacing real geometry restores true 3D depth where silhouettes matter most, such as terrain, cobblestones, and close-up hero surfaces.

## Where the name comes from
Displacement means physically moving points from their original positions, and mapping refers to driving that movement from a 2D height texture.

## When prompting AI
State the maximum displacement height in meters, ask for distance-based tessellation (or LOD fade-out) so distant surfaces do not waste triangles, and specify a linear 16-bit height map if you want to avoid stair-step banding.
