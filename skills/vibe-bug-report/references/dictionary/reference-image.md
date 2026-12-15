---
term: "reference image"
slug: reference-image
aliases: []
fields: [ai-image-video]
topics: [image-direction]
level: beginner
short_definition: "An example image supplied to guide a new image or video."
example_prompt: "Use the attached photo as a reference image for the chair’s shape and fabric. Put it in a brighter room."
vague_phrases: ["make it look like this","use the attached picture as an example"]
ai_mistake: "The model copies the room and color palette when only the chair should carry over."
sources:
  - title: "OpenAI image generation guide"
    url: "https://platform.openai.com/docs/guides/image-generation"
    supports: "Using input images as references for generation"
status: reviewed
updated: 2026-12-15
---

## Explanation

A reference image shows the tool something hard to pin down in words. It works like showing a tailor a photo of a collar while choosing a different fabric.

## Why it exists

Text can underspecify exact patterns, shapes, or colors. An example makes the intended feature easier to identify, especially when several outputs are needed.

## Where the name comes from

"Reference" is something you consult, and "image" is what you supply. The source does not document the history of the phrase.

## When prompting AI

Say which features to carry over and which are free to change. Inspect the output for details that matter.
