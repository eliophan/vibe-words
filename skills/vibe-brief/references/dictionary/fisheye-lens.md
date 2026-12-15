---
term: "fisheye lens"
slug: fisheye-lens
aliases: ["fish-eye lens"]
fields: [ai-image-video]
topics: [image-direction]
level: beginner
short_definition: "An ultra-wide lens that often makes straight lines away from the center look curved."
example_prompt: "Use a fisheye lens for a photo from the middle of a subway car. Keep the center aisle straight and let the ceiling rails bend near the edges."
vague_phrases: ["make the edges curve outward", "make it look like a door peephole"]
ai_mistake: "The model produces a standard wide view with straight rails at the edges."
related: [wide-angle-lens, lens-flare]
sources:
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#lens-and-optical-effects"
    supports: "Ultra-wide view with heavily curved lines"
  - title: "Google Cloud Imagen prompt and image attribute guide"
    url: "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/img-gen-prompt-guide#photography-modifiers"
    supports: "Fisheye as an image prompt modifier"
status: reviewed
updated: 2026-12-16
---

## Explanation

A centered line may stay straight while lines near the corners bow. Think of looking through a door peephole. You can see a wide area, and lines near the edges bend.

## Why it exists

A very wide view needs to fit onto a flat image. Fisheye lenses map that view in a way that makes many straight lines curve.

## Where the name comes from

The name combines fish and eye. The sources explain the curved view and give no history for the comparison.

## When prompting AI

Say which lines should bow and whether you want the image to fill the frame or appear inside a circle.
