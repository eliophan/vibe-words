---
term: "triplanar mapping"
slug: triplanar-mapping
aliases: ["triplanar projection", "world-space projection", "anti-tiling", "texture bombing"]
fields: [game-design]
topics: [materials, textures, shaders]
level: intermediate
short_definition: "Projecting a texture onto 3D geometry from the world X, Y, and Z axes and blending by surface normal to avoid stretched UVs."
example_prompt: "Apply triplanar mapping in world space to the procedural cliff shader so steep vertical rock faces never stretch the texture, and blend by normal sharpness 4."
vague_phrases:
  - "the rock texture stretches into ugly vertical streaks on steep cliffs"
  - "texture a procedural terrain or cave mesh without hand-unwrapping UVs"
  - "hide UV seams where two modular rock meshes meet"
ai_mistake: "An AI relies on top-down planar UVs for terrain, causing severe texture stretching on steep slopes and cliffs."
related: [normal-map, texture-atlas, pbr]
sources:
  - title: "Unity Shader Graph — Triplanar Node"
    url: "https://docs.unity3d.com/Packages/com.unity.shadergraph@14.0/manual/Triplanar-Node.html"
    supports: "Triplanar mapping generates UVs by projecting and sampling a texture three times along world-space axes, commonly used on terrain and large models where authoring UVs is impractical."
  - title: "Wikipedia — Texture mapping"
    url: "https://en.wikipedia.org/wiki/Texture_mapping"
    supports: "Standard UV unwrapping unfolds a 3D surface into 2D coordinates, which can introduce seams and distortion on complex geometry."
updated: 2026-12-16
---

## Explanation
Triplanar mapping skips traditional 2D UV coordinates and instead projects a texture onto a 3D surface from three perpendicular world-space directions—front/back (Z), left/right (X), and top/bottom (Y)—then blends the three samples smoothly based on which way the surface normal faces. Think of shining three slide projectors from the north, east, and ceiling onto a rough boulder so every face receives a sharp, undistorted image.

## Why it exists
On procedural terrain, sculpted cliffs, caves, and kitbashed rocks, standard UV unwrapping stretches badly on steep vertical slopes and leaves obvious seams. World-space triplanar projection keeps texel density uniform everywhere without hand-unwrapping every rock.

## Where the name comes from
Tri- means three and planar means flat projection planes—projecting from three orthogonal planes (XY, XZ, YZ).

## When prompting AI
Ask for world-space triplanar mapping (or object-space if the mesh moves/rotates so the texture does not "swim" through the object), specify blend sharpness, and note the 3x texture-sample cost so the AI uses it selectively on terrain and organic meshes.
