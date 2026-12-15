---
term: "film grain"
slug: film-grain
aliases: []
fields: [ai-image-video]
topics: [image-direction]
level: beginner
short_definition: "The fine, irregular texture visible in images captured on photographic film or made to resemble it."
example_prompt: "Give the street portrait subtle film grain, visible in the plain sky and midtones. Keep the face and street sign clear."
vague_phrases: ["add that fine speckled old film texture", "make smooth areas have tiny grains like a film photo"]
ai_mistake: "The model overlays large flecks, scratches, or dust that make the sign hard to read."
related: [vignette, motion-blur]
sources:
  - title: "Film grain"
    url: "https://en.wikipedia.org/wiki/Film_grain"
    supports: "Granular texture in processed film"
  - title: "OpenAI Sora 2 prompting guide"
    url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide"
    supports: "Fine grain in an example prompt"
status: reviewed
updated: 2026-12-16
---

## Explanation

Think of plain paper that shows tiny irregular marks when you look close. The pattern has no repeated grid.

## Why it exists

Film records images through tiny light-sensitive structures. A grain cue helps reproduce the visible texture when a model might otherwise render smooth surfaces.

## Where the name comes from

Film names the medium where the texture comes from. Grain describes its fine, particle-like appearance. The sources do not date the phrase.

## When prompting AI

Specify grain size and strength. Mention where it should be easiest to see and which text or features must stay clear.
