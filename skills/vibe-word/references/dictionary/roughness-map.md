---
term: "roughness map"
slug: roughness-map
aliases: ["roughness maps", "glossiness map", "microfacet roughness"]
fields: [game-design, ai-image-video]
topics: [materials, textures, 3d-graphics]
level: beginner
short_definition: "A grayscale texture controlling per-pixel surface roughness in PBR, determining whether reflections appear sharp and mirror-like or wide and matte."
example_prompt: "Add a linear roughness map to the wooden floor so worn walkways read glossy (0.25) while dusty corners stay matte (0.85), breaking up uniform plastic reflections."
vague_phrases:
  - "control which parts of a surface are shiny and which parts are matte"
  - "the whole floor has the exact same plastic sheen everywhere"
  - "add subtle fingerprints, puddles, and worn shiny spots to a material"
ai_mistake: "An AI sets one flat roughness number for an entire material or loads the roughness map in sRGB space, making materials look uniformly synthetic or washed out."
related: [pbr, albedo, normal-map, decal]
sources:
  - title: "Khronos glTF 2.0 Specification — Metallic-Roughness Material"
    url: "https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html"
    supports: "roughnessFactor and metallicRoughnessTexture encode surface roughness from 0.0 (smooth, sharp reflections) to 1.0 (completely rough, diffuse reflections) in linear space."
  - title: "LearnOpenGL — PBR Theory"
    url: "https://learnopengl.com/PBR/Theory"
    supports: "Higher microfacet roughness scatters specular reflections over a wider, dimmer cone while lower roughness produces tight, bright highlights."
updated: 2026-12-16
---

## Explanation
A roughness map is a grayscale texture (0 = mirror smooth, 1 = completely matte) that tells a PBR shader how sharply or broadly each tiny spot on a surface reflects light. Varying roughness across an object—oily fingerprints on glass, damp patches on concrete, polished handles on painted metal—is often what makes a 3D surface suddenly look real. Think of wiping one dry streak across a dusty tabletop: the color barely changes, yet the smooth streak immediately catches a crisp reflection.

## Why it exists
Real-world surfaces are never uniformly shiny; wear, moisture, grease, and dust vary from centimeter to centimeter. A single scalar roughness value makes even a detailed mesh look like injection-molded plastic.

## Where the name comes from
Roughness literally measures microscopic surface roughness—how bumpy the tiny microfacets are—and map refers to the 2D texture storing those values.

## When prompting AI
Ask for roughness variation in linear color space (often channel-packed into the green channel of an ORM texture with AO and metallic), give concrete target ranges (for example 0.15 for wet stone, 0.8 for dry plaster), and remind the AI not to invert roughness and glossiness maps.
