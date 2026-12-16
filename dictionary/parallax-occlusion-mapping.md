---
term: "parallax occlusion mapping"
slug: parallax-occlusion-mapping
aliases: ["POM", "parallax mapping", "steep parallax mapping"]
fields: [game-design]
topics: [materials, shaders, rendering]
level: advanced
short_definition: "A fragment-shader technique that ray-marches a height map to shift texture coordinates with viewing angle, faking deep 3D relief and self-occlusion on a flat polygon."
example_prompt: "Replace plain normal mapping on the floor grates and brick walls with parallax occlusion mapping using 16 ray-march steps and distance fade so they show convincing depth without tessellation."
vague_phrases:
  - "fake real 3D depth on a flat wall without adding extra triangles"
  - "make bricks and floor cracks shift perspective as the camera moves"
  - "cheaper alternative to displacement mapping for flat walls and floors"
ai_mistake: "An AI uses a fixed high step count at all distances or skips silhouette edge clamping, causing swimming artifacts at grazing angles and unnecessary GPU cost far from the camera."
related: [normal-map, displacement-mapping, pbr]
sources:
  - title: "LearnOpenGL — Parallax Mapping"
    url: "https://learnopengl.com/Advanced-Lighting/Parallax-Mapping"
    supports: "Parallax occlusion mapping traces the view ray through a heightmap across multiple depth layers and interpolates the intersection point to offset texture coordinates and simulate deep 3D relief."
updated: 2026-12-16
---

## Explanation
Parallax occlusion mapping (POM) steps along the camera's view ray through a height map inside the fragment shader and shifts the texture coordinates to where the ray hits the recessed surface. As you walk past a flat brick wall or stone floor, raised bricks appear to slide over the mortar grooves behind them with convincing depth and occlusion, using zero extra triangles. Think of a lenticular 3D postcard: the card itself is completely flat, yet tilting it shifts what is hidden behind the foreground layers.

## Why it exists
True vertex displacement requires heavy triangle subdivision, while plain normal maps look paper-flat as soon as the camera moves sideways. POM bridges the gap by delivering strong depth cues on flat walls, floors, and road surfaces at fragment-shader cost.

## Where the name comes from
Parallax is the apparent shift of objects at different depths when the viewpoint moves, and occlusion refers to higher parts of the height map hiding lower parts behind them.

## When prompting AI
Give a height scale (for example 0.04–0.08), ask for adaptive step counts (fewer steps head-on, more at grazing angles), and fade POM back to normal mapping at medium distance to save fragment-shader time.
