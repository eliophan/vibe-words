---
term: "light probe"
slug: light-probe
aliases: ["light probes", "irradiance volume", "spherical harmonics lighting"]
fields: [game-design]
topics: [lighting, rendering, 3d-graphics]
level: intermediate
short_definition: "A sample point placed in empty 3D space that stores precomputed indirect lighting so moving objects receive realistic bounce light."
example_prompt: "Place light probes across the player walkway and doorways so dynamic characters smoothly pick up the warm indoor light and cool outdoor sky as they move between rooms."
vague_phrases:
  - "moving characters look pasted on and do not match the baked room lighting"
  - "capture ambient bounce light in mid-air for dynamic objects"
  - "smoothly change character lighting when walking from sun into shade"
ai_mistake: "An AI bakes lightmaps only for static geometry and leaves dynamic characters lit by a flat ambient color, making them stand out unnaturally from the environment."
related: [global-illumination, lightmap, image-based-lighting]
sources:
  - title: "Unity Manual — Light Probes"
    url: "https://docs.unity3d.com/Manual/LightProbes.html"
    supports: "Light probes store baked lighting information about light passing through empty space so dynamic objects can sample indirect lighting as they move."
updated: 2026-12-16
---

## Explanation
A light probe is an invisible point placed in the air of a 3D scene that records the color and direction of light passing through that spot. As a character or prop moves through the level, the engine blends between the nearest probes to light it with matching bounce light. Think of hanging tiny weather sensors throughout a hall: wherever a person walks, you read the closest sensors to know the exact light reaching them.

## Why it exists
Lightmaps only work on static surfaces that never move. Without probes capturing the light field in empty space, moving characters and props cannot inherit the bounced colors and soft shadows of a baked scene, making them look disconnected from the world.

## Where the name comes from
Light is the illumination being measured, and probe means a sensor placed at a point in space to sample local conditions.

## When prompting AI
Ask the AI to place light probes denser near lighting transitions—such as doorways, windows, and corners—rather than in a uniform grid, and verify how moving characters blend between lit and shadowed zones.
