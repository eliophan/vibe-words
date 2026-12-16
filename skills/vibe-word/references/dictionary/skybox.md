---
term: "skybox"
slug: skybox
aliases: ["sky dome", "skydome"]
fields: [game-design]
topics: [atmosphere, rendering, 3d-graphics]
level: beginner
short_definition: "A textured cube or sphere centered on the camera that renders distant skies, stars, and horizons at infinite distance with minimal GPU cost."
example_prompt: "Render the night starfield using a skybox cubemap sampled at maximum depth before transparent objects so distant stars stay fixed at infinity without parallax as the player walks."
vague_phrases:
  - "the 360-degree background cube or dome showing the sky, stars, and distant horizon"
  - "why does the player walk closer to the sky background instead of it staying infinitely far away"
  - "cheap background sky environment for a 3D scene"
ai_mistake: "An AI forgets to zero out the camera's translation in the skybox view matrix, making the sky move closer as the player walks forward."
related: [atmospheric-scattering, image-based-lighting, volumetric-clouds]
sources:
  - title: "Wikipedia — Skybox (video games)"
    url: "https://en.wikipedia.org/wiki/Skybox_(video_games)"
    supports: "A skybox projects distant scenery onto a cube (or sphere for a skydome) surrounding the camera to create the illusion of infinite 3D surroundings."
updated: 2026-12-16
---

## Explanation
A skybox (or spherical skydome) wraps a 360-degree environment texture around the camera, removing camera translation so it rotates when you look around but never gets closer as you walk. Engines typically draw it last at maximum depth so only pixels not covered by walls or terrain shade the sky. Think of standing inside a painted dome that moves along with your footsteps so the painted horizon always stays infinitely far away.

## Why it exists
Modeling distant mountain ranges, clouds, and stars as real 3D geometry wastes massive polygons and hits camera far-clipping limits. A skybox renders an entire horizon in 12 triangles (a cube) and doubles as a source for environment reflections.

## Where the name comes from
Literally a 3D box textured with the sky surrounding the game world.

## When prompting AI
Ask the AI to strip camera translation from the skybox view matrix, render it with depth-test set to `less-or-equal` after opaque geometry (avoiding overdraw), and specify whether the same HDR cubemap should also drive image-based lighting.
