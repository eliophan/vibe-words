---
term: "color grading"
slug: color-grading
aliases: ["LUT", "lookup table", "color lookup table", "white balance"]
fields: [game-design, ai-image-video]
topics: [post-processing, color, cinematography]
level: beginner
short_definition: "Adjusting final image contrast, white balance, saturation, and shadow/highlight tints—often via a 3D lookup table (LUT)—to set the visual mood of a scene."
example_prompt: "Add a post-processing color grading pass with a 32x32x32 3D LUT, subtle cool shadow lift, and neutral white balance so the horror corridor reads cohesive without crushing black detail."
vague_phrases:
  - "the scene lighting is technically right but the overall colors feel raw and unpolished"
  - "apply a film color filter or 3D lookup table to unify the mood"
  - "shift shadows slightly cool and highlights warm like a movie"
ai_mistake: "An AI bakes heavy color tints into every individual material and light instead of keeping materials physically neutral and setting mood cleanly in a final color grading pass."
related: [tone-mapping, color-temperature, hdr-rendering]
sources:
  - title: "Wikipedia — Color grading"
    url: "https://en.wikipedia.org/wiki/Color_grading"
    supports: "Color grading alters and enhances the color, contrast, and tonal mood of an image or video, commonly using digital tools and lookup tables (LUTs)."
updated: 2026-12-16
---

## Explanation
Color grading is the final stylistic polish pass that adjusts white balance, contrast, saturation, and separate tints for shadows, midtones, and highlights across the rendered frame. In real-time games, complex adjustments are often baked into a tiny 3D lookup table (LUT) texture so the GPU applies the entire cinematic look in a single fast texture read. Think of developing a photograph in a darkroom: the camera captured the truth, and grading sets the emotional mood.

## Why it exists
Raw physically based renders often look clinically neutral or slightly flat. Separating artistic mood into a dedicated grading pass lets artists keep materials and lights physically consistent while shifting a scene from bleak winter to golden summer in seconds.

## Where the name comes from
From cinema film labs, where "color timers" graded reels to match and balance colors across shots.

## When prompting AI
Keep color grading subtle (avoid crushing blacks or oversaturating midtones), specify whether adjustments run before or after tone mapping, and ask for a 3D LUT when you want repeatable film looks at minimal GPU cost.
