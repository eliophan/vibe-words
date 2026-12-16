---
term: "water caustics"
slug: water-caustics
aliases: ["caustic light", "underwater caustics"]
fields: [game-design, ai-image-video]
topics: [water, lighting, shaders]
level: intermediate
short_definition: "Bright, dancing web-like light patterns focused onto underwater surfaces by curved ripples refracting sunlight at the water's surface."
example_prompt: "Project animated water caustics onto the shallow riverbed below water level using two counter-scrolling Voronoi textures with chromatic RGB offset, fading out smoothly past 6 meters depth."
vague_phrases:
  - "the shimmering bright net of light dancing on the bottom of a swimming pool"
  - "shallow underwater rocks look flat and lifeless without rippling light patterns"
  - "animated light ripples projected onto sand and piers beneath sunlit water"
ai_mistake: "An AI draws caustics onto the water surface itself instead of projecting them onto submerged geometry below water level, or leaves them equally bright inside deep shadows."
related: [refraction, gerstner-waves, lighting, decal]
sources:
  - title: "Wikipedia — Caustic (optics)"
    url: "https://en.wikipedia.org/wiki/Caustic_(optics)"
    supports: "An optical caustic is the bright envelope of light rays refracted or reflected by a curved surface such as rippled water onto a floor or wall."
updated: 2026-12-16
---

## Explanation
Water caustics are the shimmering, spiderweb-like bands of bright light that dance across a pool floor, sandbar, or boat hull beneath sunlit water. Each curved ripple on the surface acts like a moving lens, concentrating sunlight onto bright ridges and leaving dimmer troughs beside them. Think of sunlight shining through a bumpy glass water tumbler onto a tabletop: the curved glass focuses bright shimmering ribbons onto the wood.

## Why it exists
Without caustics, underwater scenes and shallow shorelines look like plain dry geometry tinted blue. Projecting animated caustic patterns onto submerged surfaces—and attenuating them by depth and sunlight shadows—instantly sells real water.

## Where the name comes from
From Greek *kaustikos* ("burning"), referring to curved lenses or mirrors focusing light rays to bright burning points.

## When prompting AI
Ask the AI to project caustics in world space (aligned to the sun direction) only onto surfaces below the water plane, mask them by direct sunlight visibility so they disappear in shadow, and fade them smoothly with water depth.
