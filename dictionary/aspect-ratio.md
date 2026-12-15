---
term: "aspect ratio"
slug: aspect-ratio
aliases: []
fields: [ai-image-video]
topics: [framing]
level: beginner
short_definition: "The width of an image or video relative to its height."
example_prompt: "Generate the promo image in a 4:5 aspect ratio and keep the whole product visible."
vague_phrases:
  - "make it tall for the feed"
  - "make it fit a portrait post"
  - "the image looks stretched"
ai_mistake: "The model picks a wide canvas or crops the product when the image is resized."
sources:
  - title: "Google Cloud Imagen prompt and image attribute guide"
    url: "https://cloud.google.com/vertex-ai/generative-ai/docs/image/img-gen-prompt-guide"
    supports: "Aspect ratio options for generated images"
status: reviewed
updated: 2026-12-15
---

## Explanation

A square picture has the same width and height, while a 4:5 picture is taller. Think of picking a picture frame before printing the photo.

## Why it exists

Different placements give the same image different amounts of horizontal and vertical space. A crop chosen after generation can remove the subject or text.

## Where the name comes from

The name pairs "aspect," the shape in view, with "ratio," a comparison between two numbers. The source does not document the history of the phrase.

## When prompting AI

State the width-to-height ratio and the placement. Name what must stay inside the crop.
