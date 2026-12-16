---
term: "Fresnel effect"
slug: fresnel-effect
aliases: ["Fresnel", "Fresnel reflectance", "grazing-angle reflection"]
fields: [game-design, ai-image-video]
topics: [materials, reflections, shaders]
level: intermediate
short_definition: "The optical property where surfaces reflect much more light at shallow, grazing viewing angles than when viewed straight on."
example_prompt: "Add a physically based Fresnel effect to the lake water shader so looking straight down shows the riverbed while looking across toward the horizon reflects the sky like a mirror."
vague_phrases:
  - "water should look transparent straight down but mirror-like near the horizon"
  - "add subtle bright rim reflection along the curved edges of glass and leather"
  - "reflections look equally flat from every viewing angle"
ai_mistake: "An AI blends water transparency and reflection with a fixed constant like 50%, making lakes look like cloudy plastic instead of shifting with viewing angle."
related: [pbr, specular-highlight, screen-space-reflections]
sources:
  - title: "Wikipedia — Fresnel equations"
    url: "https://en.wikipedia.org/wiki/Fresnel_equations"
    supports: "At near-grazing incidence, surfaces become strongly reflective and mirror-like even when they reflect little light straight on."
updated: 2026-12-16
---

## Explanation
The Fresnel effect describes how almost every non-metallic surface—water, glass, painted car hoods, even matte asphalt—becomes far more reflective when viewed at a shallow grazing angle than when viewed head-on. Looking straight down into a clear pond lets you see pebbles on the bottom; looking out across the pond at a low angle turns the surface into a bright mirror of the sky. Think of skimming your gaze along a polished wooden table toward a window: the far end gleams brightly while the spot directly below your eyes shows plain wood grain.

## Why it exists
Without Fresnel falloff, custom shaders for water, glass, forcefields, or stylized rim materials look flat and synthetic because real surfaces never reflect uniformly at all angles. Modeling Fresnel is a core pillar of realistic PBR shading.

## Where the name comes from
Named after French physicist Augustin-Jean Fresnel, who derived the Fresnel equations describing how light reflects and refracts at boundaries between media.

## When prompting AI
Ask for Schlick's Fresnel approximation in custom shaders (using base reflectance `F0` around `0.04` for non-metals or `0.02` for water), and remember that standard PBR shaders already include Fresnel automatically—avoid stacking a second fake rim glow on top unless aiming for a stylized look.
