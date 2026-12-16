---
term: "emissive lighting"
slug: emissive-lighting
aliases: ["emissive material", "self-illumination", "emissive map"]
fields: [game-design, ai-image-video]
topics: [lighting, materials, rendering]
level: beginner
short_definition: "Light or glow produced directly by a surface's material—such as screens, neon signs, or lava—independent of external light sources."
example_prompt: "Add an emissive lighting mask to the control panel material so only the indicator LEDs glow at intensity 3.0 and trigger subtle bloom, while the dark casing stays matte."
vague_phrases:
  - "make the neon sign and screens glow on their own in the dark"
  - "a surface that emits light instead of only reflecting it"
  - "parts of a texture should stay bright even in pitch black"
ai_mistake: "An AI makes the whole mesh unlit or forgets that an emissive material alone may not cast light onto nearby objects unless global illumination or a paired light is enabled."
related: [lighting, global-illumination, pbr]
sources:
  - title: "Khronos glTF 2.0 Specification — Materials"
    url: "https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html"
    supports: "Materials define emissiveTexture and emissiveFactor properties to control the color and intensity of light emitted directly by a surface."
updated: 2026-12-16
---

## Explanation
Emissive lighting makes a material appear to emit light from its own surface, controlled by an emissive color, intensity, and optional mask texture. Even in a pitch-black room with zero lamps, emissive areas like monitor pixels, LED strips, or glowing runes stay bright. Think of glow-in-the-dark stickers on a bedroom ceiling: they shine on their own without needing a flashlight pointed at them.

## Why it exists
Scenes contain many small glowing elements—buttons, windows, headlights, signage—where placing a separate dynamic light object for every glowing pixel would be impossible to manage or render cheaply. Encoding self-illumination in the material cleanly separates glowing parts from reflective ones.

## Where the name comes from
Emissive comes from emit—the surface emits light directly rather than reflecting light from elsewhere.

## When prompting AI
Ask for an emissive mask texture so only specific details glow, specify an HDR intensity value if you want bloom, and clarify whether the glowing surface should also contribute bounce light through global illumination or a small companion point light.
