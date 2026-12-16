---
term: "color temperature"
slug: color-temperature
aliases: ["Kelvin color temperature", "Kelvin", "warm and cool lighting"]
fields: [game-design, ai-image-video]
topics: [lighting, color, cinematography]
level: beginner
short_definition: "A measure in kelvins (K) describing whether a light source appears warm orange-yellow or cool blue-white."
example_prompt: "Set the indoor desk lamp to a warm 2700K color temperature and the moonlight outside the window to 7500K so the interior and exterior read with natural warm-cool contrast."
vague_phrases:
  - "make the lamp light warmer and the sky light cooler"
  - "stop guessing RGB values for sunlight and tungsten bulbs"
  - "use realistic Kelvin values for indoor and outdoor lights"
ai_mistake: "An AI picks oversaturated RGB colors like pure yellow or neon blue for lights, making the scene look stylized or unnatural instead of physically grounded."
related: [lighting, ies-light-profile, global-illumination]
sources:
  - title: "Wikipedia — Color temperature"
    url: "https://en.wikipedia.org/wiki/Color_temperature"
    supports: "Color temperature is expressed in kelvins (K) and characterizes the warm-to-cool hue of light sources from candle flame (~1850K) and incandescent bulbs (~2700K) to daylight and overcast sky (5500K–7000K+)."
updated: 2026-12-16
---

## Explanation
Color temperature expresses the hue of a white light source as a single number in kelvins (K): lower numbers like 2000K–3000K glow warm amber like candlelight or tungsten bulbs, ~5500K looks neutral noon daylight, and 7000K+ shifts cool blue like shade or an overcast sky. Think of heating a piece of iron in a forge: as it gets hotter, its glow shifts from dim orange to yellow-white to bright blue-white.

## Why it exists
Picking raw RGB tints for lights by eye often produces unnatural, oversaturated hues that clash across a scene. Anchoring lights to physical Kelvin values makes indoor lamps, sunbeams, and sky fill harmonize the way human eyes expect.

## Where the name comes from
It comes from black-body radiation physics: the temperature in kelvins to which an ideal radiator must be heated to emit light of that same hue.

## When prompting AI
Give exact Kelvin numbers for each light role (for example, 2700K practical lamps against a 6500K sky fill) and mention white balance if you want the camera to treat one of those lights as neutral white.
