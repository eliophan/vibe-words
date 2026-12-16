---
term: "specular highlight"
slug: specular-highlight
aliases: ["specular highlights", "glossy reflections", "specular anti-aliasing"]
fields: [game-design, ai-image-video]
topics: [lighting, materials, rendering]
level: beginner
short_definition: "The bright spot of direct light reflected off a smooth or curved surface toward the camera, revealing shape and surface glossiness."
example_prompt: "Enable specular anti-aliasing on the wet cobblestone and brushed metal materials so tiny bright specular highlights do not sparkle and shimmer as the camera moves."
vague_phrases:
  - "tiny bright white dots flicker and sparkle across shiny edges when the camera moves"
  - "the bright glint of light on curved metal, glass, or eyes"
  - "sharp reflections look noisy and aliased on thin metallic trim"
ai_mistake: "An AI lowers material roughness everywhere to stop shimmering specular highlights instead of enabling specular anti-aliasing, turning shiny surfaces dull and chalky."
related: [pbr, roughness-map, fresnel-effect, mipmapping]
sources:
  - title: "Wikipedia — Specular highlight"
    url: "https://en.wikipedia.org/wiki/Specular_highlight"
    supports: "A specular highlight is the bright spot of light appearing on shiny objects when illuminated, providing strong visual cues to surface shape and location relative to light sources."
updated: 2026-12-16
---

## Explanation
A specular highlight is the concentrated glint of light that bounces off a smooth surface straight into the camera—like the bright white catchlight in an eye, the gleam on a ceramic mug, or sun glints on wet asphalt. Tight, bright highlights tell the eye a surface is smooth and glossy; wide, soft highlights signal roughness. Think of shining a lamp onto a billiard ball versus a tennis ball: the crisp dot on the billiard ball immediately reads as hard and polished.

## Why it exists
Highlights give viewers instant cues about curvature, wetness, and material hardness. On very sharp normal maps or thin geometry, sub-pixel highlights can flash on and off between frames ("fireflies" or specular aliasing), which engines counter with specular anti-aliasing that widens roughness slightly at grazing or distant normals.

## Where the name comes from
Specular comes from the Latin *speculum* (mirror), referring to mirror-like reflection rather than diffuse scattering.

## When prompting AI
Describe whether you want tight crisp highlights (low roughness) or broad satin sheen (medium roughness), and ask for specular anti-aliasing whenever detailed normal maps or metallic edges shimmer in motion.
