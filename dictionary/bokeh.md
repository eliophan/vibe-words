---
term: "bokeh"
slug: bokeh
aliases: []
fields: [ai-image-video]
topics: [image-direction]
level: beginner
short_definition: "The visual character of the blur in out-of-focus areas of an image."
example_prompt: "Create a sharp portrait with soft round bokeh from the amber shop lights behind the person."
vague_phrases: ["turn the lights behind her into soft circles", "make the background blur look smooth and rounded"]
ai_mistake: "The model puts glow around the subject but keeps the background lights sharp."
related: [shallow-depth-of-field, lens-flare]
confused_with:
  - slug: shallow-depth-of-field
    difference: "Bokeh describes how the blurred areas look. Shallow depth of field describes how little stays sharp."
sources:
  - title: "Bokeh"
    url: "https://en.wikipedia.org/wiki/Bokeh"
    supports: "Appearance of out-of-focus blur and the Japanese source of the word"
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#lens-and-optical-effects"
    supports: "Blur quality and an example using soft circles from background lights"
  - title: "Google Cloud Imagen prompt and image attribute guide"
    url: "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/img-gen-prompt-guide#photography-modifiers"
    supports: "Bokeh as a photography modifier"
status: reviewed
updated: 2026-12-16
---

## Explanation

Blurred points of light can look like soft discs, rings, or shapes with clear edges. Think of the soft dots streetlights make when you look through glasses that are out of focus for that distance. Their shape and edges affect the look.

## Why it exists

A request for blur leaves the shape and texture of blurred areas open. Point lights make that difference especially visible.

## Where the name comes from

Bokeh comes from the Japanese word boke, meaning blur or haze.

## When prompting AI

Describe the shape, size, and color of blurred highlights. Name the subject that should stay sharp.
