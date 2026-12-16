---
term: "albedo"
slug: albedo
aliases: ["base color", "albedo map", "diffuse map"]
fields: [game-design, ai-image-video]
topics: [materials, textures, 3d-graphics]
level: beginner
short_definition: "The pure, unlit surface color of a material in a PBR workflow, free of baked shadows, highlights, or directional lighting."
example_prompt: "Generate a clean sRGB albedo map for the weathered concrete wall with no baked shadows or specular highlights, keeping dark values above 30/255 so the PBR shader can light it accurately."
vague_phrases:
  - "the base color texture of a 3D model without any shadows baked in"
  - "why does my dark rock texture turn pitch black under scene lighting"
  - "flat color map before lighting and reflections are applied"
ai_mistake: "An AI uses a photo with harsh sunlight and dark shadows as an albedo texture, causing double shadows and unnatural contrast when the engine lights the model."
related: [pbr, roughness-map, normal-map, ambient-occlusion]
sources:
  - title: "Wikipedia — Albedo"
    url: "https://en.wikipedia.org/wiki/Albedo"
    supports: "Albedo is the fraction of incident light diffusely reflected by a surface, measured from 0 (total absorption) to 1 (total reflection)."
  - title: "Khronos glTF 2.0 Specification — Materials"
    url: "https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html"
    supports: "In the metallic-roughness PBR model, baseColorTexture and baseColorFactor define the surface's base color (albedo)."
updated: 2026-12-16
---

## Explanation
Albedo (also called base color) is the intrinsic color of a material before any scene lighting, shadows, or glossy reflections are added. Because real surfaces rarely absorb 100% or reflect 100% of light, valid PBR albedo values stay away from pure black and pure white so lights and shadows have room to work. Think of inspecting a paint swatch under flat, shadowless white light before painting a room: you want to see the paint's true color, not the shadows of furniture.

## Why it exists
If a color texture already contains directional shadows or bright camera glare from a photograph, those fake shadows stay frozen on the model even when the sun moves or the object rotates. Keeping albedo free of lighting data lets the renderer compute accurate shading from any angle.

## Where the name comes from
Albedo comes from the Latin word for whiteness (*albedo*), borrowed from astronomy and optics where it measures how much light a body reflects.

## When prompting AI
Remind the AI to keep the albedo texture in sRGB color space, strip baked directional shadows or highlights from it, and put crevice darkening into a separate ambient occlusion map instead.
