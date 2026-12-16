---
term: "bloom"
slug: bloom
aliases: ["HDR bloom", "glow post-processing"]
fields: [game-design, ai-image-video]
topics: [post-processing, lighting, rendering]
level: beginner
short_definition: "A post-processing effect that spreads a soft halo of light around very bright HDR pixels—like headlights, neon, or sunlit edges—mimicking camera lens scatter."
example_prompt: "Add physically based mip-chain bloom with a soft threshold at luminance 1.2 and low 0.08 blend intensity so emissive signs and sun glints glow subtly without turning the whole scene hazy."
vague_phrases:
  - "add a soft glowing halo around bright neon signs, headlights, and the sun"
  - "the whole screen looks washed out and foggy because the glow effect is too strong"
  - "make bright HDR light sources look genuinely brighter than plain white walls"
ai_mistake: "An AI sets the bloom threshold below 1.0 or cranks intensity too high, making white UI, clouds, and pale walls glow like a blurry dream sequence."
related: [hdr-rendering, emissive-lighting, tone-mapping, lens-flare]
sources:
  - title: "LearnOpenGL — Bloom"
    url: "https://learnopengl.com/Advanced-Lighting/Bloom"
    supports: "Bloom extracts bright HDR regions above a threshold, blurs them across passes, and blends the soft glow back onto the scene to convey brightness beyond monitor limits."
updated: 2026-12-16
---

## Explanation
Bloom isolates pixels in an HDR buffer whose brightness exceeds a threshold (such as the sun, laser beams, emissive LEDs, or bright specular glints), blurs them softly across a multi-scale pyramid, and adds that soft halo back onto the image. Because a monitor cannot shine brighter than pure white, that gentle light bleed tricks the eye into perceiving intense brightness. Think of looking at car headlights on a damp night: a soft halo surrounds the bulbs even though the rest of the road stays sharp.

## Why it exists
Monitors cap out at a fixed maximum white, so a white piece of paper and the sun both display the same RGB `(255, 255, 255)`. Subtle bloom communicates true intensity differences that raw pixel values cannot express alone.

## Where the name comes from
Borrowed from photography and CRT displays, where intense light "blooms" outward past the edge of a bright subject onto surrounding film or glass.

## When prompting AI
Require HDR rendering first, ask for a soft-knee threshold above `1.0` and low blend intensity (`0.04–0.12`) using a multi-mip downsample/upsample pyramid (rather than a single small blur) for clean, wide, natural halos.
