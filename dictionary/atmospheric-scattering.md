---
term: "atmospheric scattering"
slug: atmospheric-scattering
aliases: ["Rayleigh scattering", "Mie scattering", "physical sky atmosphere", "aerial perspective"]
fields: [game-design, ai-image-video]
topics: [lighting, atmosphere, rendering]
level: intermediate
short_definition: "Simulating how air molecules and dust scatter sunlight to produce realistic blue skies, orange sunsets, and distant mountain haze."
example_prompt: "Replace the static sky gradient with physical atmospheric scattering using Rayleigh and Mie parameters so raising or lowering the directional sun automatically shifts the sky from noon blue to warm sunset and fades distant ridges with aerial perspective."
vague_phrases:
  - "make the sky change color naturally from midday blue to orange sunset as the sun moves"
  - "distant mountains look too crisp and dark instead of fading softly into blue haze"
  - "physically based sky atmosphere instead of a hand-painted sky gradient"
ai_mistake: "An AI paints a static gradient skybox with uniform gray fog, so changing the sun elevation leaves midday colors frozen in place."
related: [skybox, volumetric-fog, volumetric-clouds, color-temperature]
sources:
  - title: "Wikipedia — Rayleigh scattering"
    url: "https://en.wikipedia.org/wiki/Rayleigh_scattering"
    supports: "Rayleigh scattering of sunlight by atmospheric molecules causes the blue daytime sky and warm reddened sunrises and sunsets."
  - title: "Wikipedia — Aerial perspective"
    url: "https://en.wikipedia.org/wiki/Aerial_perspective"
    supports: "Atmospheric haze reduces contrast and shifts distant objects toward the background sky color with increasing distance."
updated: 2026-12-16
---

## Explanation
Atmospheric scattering models how sunlight interacts with gases (Rayleigh scattering, creating blue skies and red sunsets) and larger dust or water droplets (Mie scattering, creating the bright glow around the sun and hazy horizons). As distance grows, that same scattered air washes over faraway hills and skyscrapers (aerial perspective), reducing contrast and shifting them toward the sky color. Think of looking down a long valley on a sunny morning: closer pines look deep dark green while distant ridges fade into pale misty blue.

## Why it exists
Hand-painted skyboxes and flat distance fog break down as soon as a game has a moving sun or huge vistas. Physical scattering ties sky color, sun halo, and distant haze to one sun angle so the whole outdoor scene stays cohesive.

## Where the name comes from
Atmospheric refers to Earth's air layer, and scattering describes light bouncing in many directions off air molecules and suspended particles.

## When prompting AI
Ask for physical sky atmosphere (Rayleigh + Mie scattering) linked to your directional sun rotation, and pair it with aerial perspective so distant terrain automatically picks up horizon haze.
