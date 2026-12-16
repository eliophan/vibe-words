---
term: "IES light profile"
slug: ies-light-profile
aliases: ["IES profile", "photometric light", "IES light"]
fields: [game-design, ai-image-video]
topics: [lighting, rendering, 3d-graphics]
level: advanced
short_definition: "A standardized data file describing how a real-world light fixture distributes intensity across angles, used to shape realistic architectural pools of light."
example_prompt: "Assign an IES light profile to the hallway wall sconces so they cast realistic scalloped cones on the plaster instead of uniform spotlight circles."
vague_phrases:
  - "make indoor lamps cast realistic shaped light patterns on the wall"
  - "spotlights look too uniform and artificial compared to real bulbs"
  - "use real manufacturer light data for architectural fixtures"
ai_mistake: "An AI uses plain point or spot lights with smooth mathematical falloff, producing sterile circular pools instead of realistic fixture patterns."
related: [lighting, color-temperature, emissive-lighting]
sources:
  - title: "Unreal Engine Documentation — IES Light Profiles"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/ies-light-profiles-in-unreal-engine"
    supports: "IES light profiles store measured photometric light distribution data from real fixtures to shape light output in 3D engines."
  - title: "Wikipedia — Illuminating Engineering Society"
    url: "https://en.wikipedia.org/wiki/Illuminating_Engineering_Society"
    supports: "The Illuminating Engineering Society (IES) publishes lighting standards and photometric conventions."
updated: 2026-12-16
---

## Explanation
An IES light profile is a small photometric data file that records how brightly a real light fixture shines at every vertical and horizontal angle. Loading it onto a virtual point or spot light makes the fixture cast the exact scallops, bands, and soft falloff of a physical lampshade, sconce, or recessed downlight. Think of a stencil cut from real lab measurements of a lamp so the virtual bulb throws the same pattern on a wall.

## Why it exists
Default game lights emit evenly in a sphere or a smooth cone, which almost no real lamp does because housings, reflectors, and bulbs block and focus light unevenly. Using measured photometric profiles produces immediately believable interior lighting without manually stacking multiple fake lights.

## Where the name comes from
IES stands for the Illuminating Engineering Society, the organization that standardized the photometric file format (`.ies`).

## When prompting AI
Name the fixture type (wall sconce, recessed downlight, streetlamp), specify whether the profile should drive intensity or only shape the mask, and pair it with a realistic Kelvin color temperature.
