---
term: "volumetric fog"
slug: volumetric-fog
aliases: ["height fog", "exponential height fog", "froxel fog", "crepuscular rays", "god rays"]
fields: [game-design, ai-image-video]
topics: [atmosphere, lighting, rendering]
level: intermediate
short_definition: "3D fog evaluated across a frustum voxel grid so light beams, shadows, and low-lying ground mist interact with scene lights in real time."
example_prompt: "Add volumetric fog with exponential height falloff concentrated below 3 meters and froxel lighting enabled so streetlamps and window shafts cast visible light cones through the mist."
vague_phrases:
  - "visible beams of sunlight streaming through forest trees or dusty windows"
  - "low mist hugging the valley floor that reacts to flashlights and streetlamps"
  - "regular fog looks flat and ignores dynamic spotlights and shadows"
ai_mistake: "An AI enables plain linear distance fog, which washes out the entire image evenly without showing light shafts, height falloff, or shadow cutouts."
related: [volumetric-lighting, atmospheric-scattering, shadow-map]
sources:
  - title: "Unity HDRP Manual — Fog"
    url: "https://docs.unity3d.com/Packages/com.unity.render-pipelines.high-definition@14.0/manual/Override-Fog.html"
    supports: "Volumetric fog evaluates light scattering and shadows across a camera-aligned 3D volume up to a configured distance, supporting height falloff and dynamic lights."
updated: 2026-12-16
---

## Explanation
Volumetric fog divides the camera's view frustum into a 3D grid of cells (froxels) and computes how much light from the sun, spotlights, and lamps scatters through the air in each cell—including shadows cast by trees, pillars, or windows. Combined with height fog, mist pools densely in low valleys while thinning cleanly above rooftops. Think of shining a flashlight across a misty theater: you see the exact 3D cone of light and the crisp shadow behind anything that steps into the beam.

## Why it exists
Classic distance fog only fades pixels toward one flat color based on depth, so spotlights and sunbeams cannot illuminate the air itself. Volumetric fog turns empty air into a tangible medium that sells scale, depth, and mood.

## Where the name comes from
Volumetric means computed across a 3D volume of space rather than a 2D surface or simple depth formula.

## When prompting AI
Specify a maximum volumetric range (such as 80–150 meters, handing off to exponential height fog beyond that), set height falloff and scattering anisotropy (for strong forward sun shafts), and keep froxel grid resolution tuned for your GPU budget.
