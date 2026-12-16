---
term: "planar reflections"
slug: planar-reflections
aliases: ["planar reflection", "mirror reflection", "planar reflection probe"]
fields: [game-design]
topics: [rendering, reflections, shaders]
level: intermediate
short_definition: "Rendering the scene a second time from a mirrored camera across a flat plane to produce exact reflections on mirrors, calm lakes, or polished floors."
example_prompt: "Add planar reflections to the bathroom mirror at half resolution with a 15-meter clip distance so the player character reflects accurately without doubling the full scene cost."
vague_phrases:
  - "build an accurate bathroom mirror that reflects the player even when they face it"
  - "water reflections break whenever objects leave the top of the screen"
  - "render an exact reflection across a flat lake or glass floor"
ai_mistake: "An AI uses screen-space reflections for a bathroom mirror where the player's own face is off-camera, leaving a blank or smeared reflection."
related: [screen-space-reflections, reflection-probe, ray-tracing]
sources:
  - title: "Unity HDRP Manual — Planar Reflection Probe"
    url: "https://docs.unity3d.com/Packages/com.unity.render-pipelines.high-definition@14.0/manual/Planar-Reflection-Probe.html"
    supports: "Planar reflection probes capture accurate reflections for flat reflective surfaces by rendering from a mirrored viewpoint."
updated: 2026-12-16
---

## Explanation
Planar reflections flip a secondary camera across a flat surface—like a mirror, calm water plane, or marble lobby floor—and render the scene from that mirrored viewpoint into a texture applied onto the surface. Because it renders true 3D geometry from the reflected angle, it shows objects and character backs that screen-space reflections cannot see. Think of cutting a window into a wall and filming an identical flipped room behind it.

## Why it exists
Screen-space reflections fail on mirrors facing the player because the back of the character or room behind the camera is not in the screen buffer. Planar reflections solve exact flat-surface reflections without needing hardware ray tracing.

## Where the name comes from
Planar means lying on a single flat plane: the mirrored camera trick works only for flat reflective planes, not curved spheres or cars.

## When prompting AI
Restrict planar reflections to hero flat surfaces (mirrors, calm water), ask for half-resolution rendering with reduced LOD and a short cull distance, and disable the extra pass when the mirror is outside the camera frustum.
