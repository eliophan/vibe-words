---
term: "dolly shot"
slug: dolly-shot
aliases: []
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "A view made while the camera moves closer to or farther from the subject."
example_prompt: "Use a slow dolly shot toward the coffee grinder, starting at the doorway and stopping at the counter after five seconds."
vague_phrases: ["move the camera closer through the room", "back the camera away from the table"]
ai_mistake: "The image enlarges in place so the counter and doorway barely change position relative to each other."
related: [camera-movement, truck-shot, parallax]
sources:
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#camera-movements"
    supports: "Forward and backward camera travel"
  - title: "Camera dolly"
    url: "https://en.wikipedia.org/wiki/Camera_dolly"
    supports: "Wheeled camera support called a dolly"
  - title: "OpenAI Sora 2 prompting guide"
    url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide"
    supports: "A dolly-in and a push-in with parallax in sample prompts"
status: reviewed
updated: 2026-12-16
---

## Explanation

As the camera approaches, some objects disappear behind the frame edges and others become easier to see. Compare walking toward a bookshelf with watching it from the doorway. The shelf edges and the doorframe line up differently as you walk.

## Why it exists

The camera's position sets the overlap of near and far objects. Changing that position makes the space itself easier to see.

## Where the name comes from

Dolly is the camera's moving support. Prompt guides use dolly in and dolly out for the direction of travel. The sources do not date the term.

## When prompting AI

State where the camera starts and ends. Include a nearby object whose change in position should be visible.
