---
term: "reflection probe"
slug: reflection-probe
aliases: ["reflection probes", "reflection capture", "box-projected cubemap", "parallax-corrected cubemap"]
fields: [game-design]
topics: [rendering, reflections, lighting]
level: intermediate
short_definition: "A 360-degree cubemap capture placed in a 3D space to supply local environment reflections for nearby glossy and metallic surfaces."
example_prompt: "Place a box-projected reflection probe inside the subway station matching the room bounds so glossy tiles reflect the tunnel walls instead of the outdoor sky."
vague_phrases:
  - "indoor chrome objects are reflecting the outdoor sky instead of the room"
  - "bake a local 360-degree reflection map for each room"
  - "reflections slide weirdly across flat floors because the cubemap assumes infinite distance"
ai_mistake: "An AI relies on a single outdoor sky cubemap for an entire level, making indoor mirrors and wet floors reflect bright blue sky."
related: [screen-space-reflections, image-based-lighting, light-probe]
sources:
  - title: "Unity Manual — Reflection Probe"
    url: "https://docs.unity3d.com/Manual/class-ReflectionProbe.html"
    supports: "Reflection probes capture a surrounding cubemap (baked or refreshed at runtime) to supply local reflections in a scene."
updated: 2026-12-16
---

## Explanation
A reflection probe captures a 360-degree snapshot (a cubemap) of the surrounding environment from a specific point in a level so nearby reflective surfaces mirror the actual room around them instead of a generic sky. Adding box projection (parallax correction) maps that cubemap onto the room's bounding box so reflections shift naturally as the player walks past. Think of placing a small chrome sphere in each room to photograph its walls once, then reusing that local reflection for every shiny prop inside that room.

## Why it exists
A single global skybox only works outdoors; indoors, walls and ceilings block the sky and have completely different colors and lights. Local probes give every room believable reflections at tiny runtime cost and serve as the fallback when screen-space reflections miss.

## Where the name comes from
Reflection names the captured visual data, and probe refers to the virtual point sensor placed inside the 3D scene.

## When prompting AI
Place one probe per distinct room or lighting zone, enable box projection sized to the room walls for interiors, and bake probes statically unless the scene's lighting changes dynamically.
