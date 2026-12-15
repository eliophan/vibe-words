---
term: "soft light"
slug: soft-light
aliases: ["soft lighting"]
fields: [ai-image-video]
topics: [image-direction]
level: beginner
short_definition: "Light that produces gradual shadow edges and smooth changes from light to dark."
example_prompt: "Use soft light from a large window for the soap photo. Give the bar a gentle shadow with a broad, faded edge."
vague_phrases: ["take away the sharp shadow edges", "light it like a cloudy day near a window"]
ai_mistake: "The model lowers brightness but leaves a crisp outline under the soap."
related: [lighting, fill-light, high-key-lighting]
sources:
  - title: "Hard and soft light"
    url: "https://en.wikipedia.org/wiki/Hard_and_soft_light"
    supports: "Soft light wraps around objects and casts diffused shadows with soft edges, depending on source size and distance"
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#lighting"
    supports: "Examples including overcast daylight and soft window sunlight"
  - title: "OpenAI Sora 2 prompting guide"
    url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide"
    supports: "Diffuse light and soft window light as prompt directions"
status: reviewed
updated: 2026-12-16
---

## Explanation

Curved surfaces change gradually from bright to dark under a broad source. Think of comparing your shadow on a cloudy day with your shadow under a small lamp. The cloudy-day edge fades more gradually.

## Why it exists

Light arriving from a broad apparent source reaches around part of an object. The boundary between bright and dark areas becomes gradual.

## Where the name comes from

Soft refers to the gradual transition at the edge of the shadow. The sources do not date the term.

## When prompting AI

Name a large apparent light source such as a broad window and describe the shadow edge to look for.
