---
term: "chromatic aberration"
slug: chromatic-aberration
aliases: ["color fringing", "lens chromatic aberration"]
fields: [game-design, ai-image-video]
topics: [post-processing, cinematography, rendering]
level: beginner
short_definition: "A lens effect where red, green, and blue channels separate slightly toward the edges of the screen, mimicking imperfect glass optics or visual impact."
example_prompt: "Add subtle radial chromatic aberration (max 1.5px offset near screen corners, zero at center) triggered briefly during explosion shockwaves, with a user toggle to disable it."
vague_phrases:
  - "red and cyan color fringes splitting along the edges of the screen like a camera lens"
  - "brief RGB split effect when the player takes damage or an explosion hits"
  - "the edges of the image look blurry with rainbow outlines"
ai_mistake: "An AI applies strong constant chromatic aberration across the whole screen—including UI text—causing eye strain and unreadable edges."
related: [vignette, film-grain, lens-flare, bloom]
sources:
  - title: "Wikipedia — Chromatic aberration"
    url: "https://en.wikipedia.org/wiki/Chromatic_aberration"
    supports: "Chromatic aberration occurs when a lens refracts different wavelengths of light differently, producing colored fringes along high-contrast boundaries, especially toward image edges."
updated: 2026-12-16
---

## Explanation
Chromatic aberration shifts the red, green, and blue color channels slightly apart—usually radiating outward toward the corners of the frame while keeping the center sharp—producing faint red/cyan or purple/green fringes along high-contrast silhouettes. Games use a whisper of it to mimic vintage cinema glass or pulse it momentarily for hits, glitches, and shockwaves. Think of looking through the edge of a cheap magnifying glass where black letters pick up thin blue and orange outlines.

## Why it exists
Real camera lenses bend different wavelengths of light by slightly different amounts, so subtle edge fringing adds photographic imperfection to sterile CG renders and provides an unmistakable visual cue for impact or disorientation.

## Where the name comes from
Chromatic means relating to color, and aberration means a deviation from ideal optical focus.

## When prompting AI
Keep static chromatic aberration extremely subtle (under 1–2 pixels at the very corners, masked to zero in the center), apply it before HUD/UI rendering so text stays crisp, and provide a graphics-settings toggle since some players dislike it.
