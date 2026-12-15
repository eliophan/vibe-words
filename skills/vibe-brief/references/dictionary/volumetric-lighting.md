---
term: "volumetric lighting"
slug: volumetric-lighting
aliases: ["volumetric light"]
fields: [ai-image-video]
topics: [image-direction]
level: beginner
short_definition: "An effect in which light is visible through a volume of air because of fog, dust, or other particles."
example_prompt: "Use volumetric lighting with one diagonal beam through the attic window. Keep a thin layer of dust in the air and the boxes clear."
vague_phrases: ["show the actual ray through the dusty air", "make the beam visible in the mist"]
ai_mistake: "The model paints a bright patch on the floor but leaves the path to the window invisible."
related: [lighting, lens-flare]
sources:
  - title: "Volumetric lighting"
    url: "https://en.wikipedia.org/wiki/Volumetric_lighting"
    supports: "Visible light beams passing through a volume of air with fog, dust, or smoke"
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#lighting"
    supports: "Volumetric lighting makes rays visible"
  - title: "OpenAI Sora 2 prompting guide"
    url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide"
    supports: "Volumetric light as a visual cue in prompts"
status: reviewed
updated: 2026-12-16
---

## Explanation

The part of the air lit by a beam can look bright all the way from a window to the floor. Think of seeing a flashlight beam in fog. The haze lets you see the path before it reaches a surface.

## Why it exists

Light passing through clear air is hard to see from the side. Particles in the air scatter some of it toward the viewer.

## Where the name comes from

Volumetric refers to the volume of space the light passes through. The sources do not date the phrase.

## When prompting AI

Name the source, direction, and material in the air. State how much of the subject should remain clear.
