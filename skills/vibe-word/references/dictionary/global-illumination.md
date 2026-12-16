---
term: "global illumination"
slug: global-illumination
aliases: ["GI", "indirect lighting", "real-time GI", "baked GI", "color bleeding"]
fields: [game-design, ai-image-video]
topics: [lighting, rendering, 3d-graphics]
level: intermediate
short_definition: "Rendering algorithms that simulate both direct light from sources and indirect light bouncing between surfaces in a 3D scene."
example_prompt: "Enable global illumination in the indoor scene so sunlight hitting the wooden floor bounces warm indirect light onto the ceiling and walls instead of leaving shadowed areas flat gray."
vague_phrases:
  - "shadows look flat and dead because light does not bounce off walls"
  - "the room feels fake because only surfaces facing the lamp are lit"
  - "light reflecting off a red wall should tint nearby white surfaces"
ai_mistake: "An AI cranks up a uniform ambient light value instead of adding indirect bounce lighting, washing out dark crevices and making the scene look flat."
related: [lighting, lightmap, light-probe, image-based-lighting, ambient-occlusion]
sources:
  - title: "Wikipedia — Global illumination"
    url: "https://en.wikipedia.org/wiki/Global_illumination"
    supports: "Global illumination (GI), or indirect illumination, refers to 3D graphics algorithms that model both direct light from sources and indirect light reflected off other surfaces."
  - title: "Unity Manual — Lightmapping"
    url: "https://docs.unity3d.com/Manual/Lightmapping.html"
    supports: "Engines provide both baked and real-time global illumination workflows to compute indirect surface lighting."
updated: 2026-12-16
---

## Explanation
Global illumination calculates not only light that travels straight from a lamp or sun to a surface, but also light that bounces off floors, walls, and objects onto neighboring surfaces. That bounced light softly fills shadowed corners and carries subtle color from the surfaces it reflects off (color bleeding). Think of a sunlit room with a bright red rug: even the white ceiling directly out of the sun's path picks up a faint warm glow bounced up from the floor.

## Why it exists
Direct-only lighting evaluates each surface point against light sources in isolation, so anything in shadow receives zero light unless you add a flat constant brightness everywhere. Real spaces look cohesive because light bounces multiple times, grounding objects in their surroundings and giving shadowed areas believable depth and color.

## Where the name comes from
Global contrasts with local illumination: instead of computing light locally at one surface point from light sources alone, it considers how light moves across the entire scene.

## When prompting AI
State whether you need baked global illumination (for static levels with low runtime cost) or real-time GI (for dynamic time-of-day or destructible scenes), and name the target engine or renderer so the AI picks an appropriate technique such as lightmaps, light probes, or screen-space GI.
