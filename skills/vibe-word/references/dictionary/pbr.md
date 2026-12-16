---
term: "PBR"
slug: pbr
aliases: ["physically based rendering", "metallic-roughness workflow", "GGX", "microfacet BRDF"]
fields: [game-design, ai-image-video]
topics: [materials, rendering, 3d-graphics]
level: beginner
short_definition: "A material and shading model grounded in real-world light physics—microfacet surfaces, energy conservation, and standardized metallic-roughness parameters."
example_prompt: "Convert the prop shaders to a PBR metallic-roughness workflow using albedo, metallic, roughness, and normal maps so materials look consistent under both indoor lamps and outdoor HDRI sky lighting."
vague_phrases:
  - "materials look like shiny plastic instead of real metal, wood, and stone"
  - "assets look fine in one room but completely broken under different lighting"
  - "standard realistic 3D material model with metallic and roughness sliders"
ai_mistake: "An AI writes an ad-hoc Phong or Blinn-Phong shader that violates energy conservation, making rough surfaces reflect too brightly or metals look gray and chalky."
related: [albedo, roughness-map, normal-map, image-based-lighting, subsurface-scattering]
sources:
  - title: "LearnOpenGL — PBR Theory"
    url: "https://learnopengl.com/PBR/Theory"
    supports: "Physically based rendering uses a microfacet surface model, enforces energy conservation, and evaluates a physically based BRDF so materials respond realistically to light."
  - title: "Khronos glTF 2.0 Specification — Metallic-Roughness Material"
    url: "https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html"
    supports: "glTF 2.0 standardizes the PBR metallic-roughness material model across 3D engines."
updated: 2026-12-16
---

## Explanation
Physically based rendering (PBR) models how light actually scatters off microscopic bumps (microfacets) on real surfaces and obeys energy conservation—a surface can never reflect more light than hits it. Instead of tweaking arbitrary shininess numbers per room, artists author standardized maps such as albedo, metallic, and roughness, and the engine shades them consistently under any light. Think of using real grams and Celsius in a recipe instead of "a pinch" and "medium heat": the dish turns out right in any kitchen.

## Why it exists
Older ad-hoc lighting models looked passable only under the exact lights they were tuned for; moving an asset from a sunny courtyard into a dim cave broke its appearance. Grounding shaders in physical rules makes assets reusable across every scene and lighting condition.

## Where the name comes from
PBR is an acronym for Physically Based Rendering—rendering guided by physical optical principles rather than arbitrary artistic approximations.

## When prompting AI
Ask for the metallic-roughness PBR workflow (matching glTF 2.0, Three.js, Unity, and Unreal), specify which channels are linear vs sRGB (albedo in sRGB; metallic, roughness, and normal maps in linear), and pair PBR materials with image-based lighting so metals have an environment to reflect.
