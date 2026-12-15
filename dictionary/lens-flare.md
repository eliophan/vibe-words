---
term: "lens flare"
slug: lens-flare
aliases: []
fields: [ai-image-video]
topics: [image-direction]
level: beginner
short_definition: "Light streaks or shapes caused by bright light scattering or reflecting inside a lens."
example_prompt: "Add a subtle lens flare as the afternoon sun enters the upper-left corner. Keep the runner's face clear."
vague_phrases: ["put a faint streak across the lens from the sun", "add little reflections when the camera faces the lamp"]
ai_mistake: "The model washes out the frame or paints a glow around the runner."
related: [backlighting, bokeh]
sources:
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#lens-and-optical-effects"
    supports: "Bright light entering a lens produces streaks and shapes"
  - title: "OpenAI Sora 2 prompting guide"
    url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide"
    supports: "Flare examples in generated video"
status: reviewed
updated: 2026-12-16
---

## Explanation

A bright lamp near the edge of the view can leave streaks or circles elsewhere in the image. Think of the extra reflections you see at night when a bright lamp shines across your glasses.

## Why it exists

Bright light can bounce between glass surfaces. Those extra paths can add shapes away from the light source itself.

## Where the name comes from

Lens names the part where the effect forms. Flare describes a sudden or conspicuous brightness. The sources do not date the phrase.

## When prompting AI

Give the light source, position, and intensity. Name any details the flare should leave readable.
