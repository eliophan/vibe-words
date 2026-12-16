---
term: "subsurface scattering"
slug: subsurface-scattering
aliases: ["SSS", "screen-space subsurface scattering", "translucency", "two-sided foliage shading"]
fields: [game-design, ai-image-video]
topics: [materials, lighting, rendering]
level: intermediate
short_definition: "Light penetrating a translucent surface, scattering underneath, and exiting at a different point—essential for realistic skin, wax, marble, and backlit leaves."
example_prompt: "Enable subsurface scattering on the character skin shader with a warm red scatter radius and a thickness map so ears and fingertips glow softly when backlit by the sun."
vague_phrases:
  - "character skin looks like hard clay or plastic under strong light"
  - "light should glow softly through ears, candle wax, and thin leaves"
  - "make translucent organic materials scatter light beneath the surface"
ai_mistake: "An AI uses alpha transparency instead of subsurface scattering, making skin or leaves look see-through like glass instead of softly glowing."
related: [pbr, lighting, albedo]
sources:
  - title: "Wikipedia — Subsurface scattering"
    url: "https://en.wikipedia.org/wiki/Subsurface_scattering"
    supports: "Subsurface scattering is the mechanism of light transport in which light penetrates a translucent surface, scatters internally, and exits at a different point."
updated: 2026-12-16
---

## Explanation
Subsurface scattering (SSS) simulates what happens when light enters a semi-translucent material—like human skin, marble, milk, wax, or a leaf—bounces around beneath the surface, and emerges slightly softened and tinted elsewhere. Without it, backlit ears and leaves turn opaque and dark like painted stone. Think of holding a flashlight behind your fingers in a dark room: your skin glows warm red even though you cannot see through it like glass.

## Why it exists
Standard opaque PBR shaders assume light reflects instantly at the exact point it hits. Organic materials look lifeless and mannequin-like under that assumption because real skin and foliage soften shadows and glow warmly where thin areas catch backlight.

## Where the name comes from
Subsurface means beneath the surface, and scattering describes light bouncing in many directions inside the material before exiting.

## When prompting AI
Name the material type (skin, wax, foliage, jade), specify a scatter color and radius (or a thickness map so thin areas like ears and leaves transmit more light), and mention screen-space SSS if you need a real-time game-engine approximation.
