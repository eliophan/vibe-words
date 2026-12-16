---
term: "mipmapping"
slug: mipmapping
aliases: ["mipmaps", "mipmap chain", "trilinear filtering", "anisotropic filtering"]
fields: [game-design]
topics: [textures, performance, rendering]
level: beginner
short_definition: "Pre-generating progressively smaller half-size copies of a texture so the GPU samples an appropriately scaled version at distance, eliminating shimmer and improving cache speed."
example_prompt: "Generate full mipmapping chains with 8x anisotropic filtering for all 3D floor and wall textures so distant tiled patterns stop shimmering and stay sharp at oblique angles."
vague_phrases:
  - "distant tiled floors and fences flicker and shimmer like noisy static when moving"
  - "textures look weirdly blurry when looking down a long hallway at a shallow angle"
  - "pre-filtered downscaled texture levels for distant 3D surfaces"
ai_mistake: "An AI disables mipmaps to make distant textures 'sharper', causing severe sparkling aliasing shimmer and slower GPU texture-cache performance."
related: [texture-atlas, virtual-texturing, level-of-detail, specular-highlight]
sources:
  - title: "Wikipedia — Mipmap"
    url: "https://en.wikipedia.org/wiki/Mipmap"
    supports: "Mipmaps are pre-calculated, progressively downfiltered copies of a texture used in 3D games to reduce aliasing artifacts and increase rendering speed."
updated: 2026-12-16
---

## Explanation
Mipmapping stores a chain of pre-filtered, progressively half-sized copies of every texture—for example 2048px, 1024px, 512px, all the way down to 1×1—adding about one-third extra memory. When a wall sits far away and covers only 64 pixels on screen, the GPU automatically samples the 64px mip level instead of jumping erratically across a 2048px image. Pairing mipmaps with anisotropic filtering keeps floors and roads sharp even at steep grazing angles. Think of keeping a thumbnail next to a full poster so you do not have to squint at every speck from across the room.

## Why it exists
Sampling a high-resolution texture on a tiny distant polygon skips hundreds of texels between adjacent screen pixels, creating sparkling moiré static in motion and thrashing the GPU texture cache. Pre-filtered mip levels keep motion smooth and cache hits high.

## Where the name comes from
MIP stands for the Latin phrase *multum in parvo*, meaning "much in a small space."

## When prompting AI
Keep mipmapping enabled on all 3D world textures (turning it off only for crisp pixel-art UI or unscaled sprites), enable 8x or 16x anisotropic filtering on floors and roads, and ensure texture atlases include padding gutters so lower mip levels do not bleed across sub-textures.
