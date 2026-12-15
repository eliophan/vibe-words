---
term: "golden hour"
slug: golden-hour
aliases: []
fields: [ai-image-video]
topics: [image-direction]
level: beginner
short_definition: "The period shortly after sunrise or before sunset when low sunlight often looks warm."
example_prompt: "Show a garden path at golden hour. Use low amber light from the left and long shadows toward the right."
vague_phrases: ["make it look like warm light just before sunset", "give it early morning sun close to the horizon"]
ai_mistake: "The model gives the path a warm tint but leaves the shadows directly underneath objects."
related: [backlighting, soft-light]
sources:
  - title: "Golden hour (photography)"
    url: "https://en.wikipedia.org/wiki/Golden_hour_(photography)"
    supports: "Period shortly after sunrise or before sunset when low sunlight is redder and softer"
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#lighting"
    supports: "Golden hour as a time-of-day and lighting cue"
  - title: "Google Cloud Imagen prompt and image attribute guide"
    url: "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/img-gen-prompt-guide#photography-modifiers"
    supports: "Golden-hour lighting in an image prompt"
  - title: "OpenAI Sora 2 prompting guide"
    url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide"
    supports: "Golden-hour example with late sunlight"
status: reviewed
updated: 2026-12-16
---

## Explanation

Low sunlight can give buildings warm edges while casting shadows far across the street. Think of your shadow stretching across a sidewalk late in the day. The low sun sets both the direction and the length of the shadow.

## Why it exists

The sun's position changes what the light hits and where shadows fall. A color instruction alone leaves its height and direction open.

## Where the name comes from

Golden describes the warm look of the sunlight, and hour refers to a period around sunrise or sunset. The sources do not date the phrase.

## When prompting AI

Specify sunrise or sunset and where the light comes from. Describe the direction and length of shadows you want.
