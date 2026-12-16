---
term: "HDR rendering"
slug: hdr-rendering
aliases: ["high dynamic range rendering", "linear rendering", "floating-point framebuffer"]
fields: [game-design, ai-image-video]
topics: [rendering, post-processing, lighting]
level: intermediate
short_definition: "Computing scene lighting in floating-point color buffers that allow brightness values above 1.0 before compressing them for display."
example_prompt: "Switch the offscreen render target to a 16-bit floating-point RGBA buffer for HDR rendering so sunlight and emissive neon preserve brightness above 1.0 prior to bloom and tone mapping."
vague_phrases:
  - "bright lights and windows clip to flat white blobs with no detail"
  - "bloom glows on plain white walls instead of only on genuinely bright light sources"
  - "store scene brightness above 1.0 before tone mapping"
ai_mistake: "An AI renders directly into an 8-bit sRGB framebuffer, clamping all bright lights to 1.0 so bloom and exposure cannot tell a white wall apart from the sun."
related: [tone-mapping, bloom, auto-exposure, emissive-lighting]
sources:
  - title: "LearnOpenGL — HDR"
    url: "https://learnopengl.com/Advanced-Lighting/HDR"
    supports: "HDR rendering uses floating-point framebuffers to store light intensities exceeding 1.0 so bright detail is preserved before tone mapping to standard display range."
updated: 2026-12-16
---

## Explanation
HDR (high dynamic range) rendering performs all lighting calculations inside a floating-point color buffer (typically 16-bit half-float per channel) instead of clamping brightness between 0.0 and 1.0. A white wall might sit at `0.8`, a fluorescent tube at `5.0`, and the midday sun at `100.0`—all preserved cleanly until post-processing (bloom, auto-exposure, and tone mapping) compresses the final frame for the monitor. Think of recording audio in 32-bit float: loud crashes never clip into distortion before the final mixdown.

## Why it exists
Real-world brightness spans orders of magnitude between dim shadows and sunlit skies. Clamping values at `1.0` during shading throws away highlight detail and makes it impossible for bloom or eye adaptation to distinguish a bright lamp from white paint.

## Where the name comes from
HDR stands for High Dynamic Range—a much wider ratio between the darkest and brightest representable light intensities than standard 8-bit displays.

## When prompting AI
Ask for a 16-bit float (`RGBA16F`) linear render target for lighting, followed by bloom, exposure, and tone mapping, and convert to sRGB only at the final output stage.
