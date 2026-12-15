---
term: "negative prompt"
slug: negative-prompt
aliases: []
fields: [ai-image-video]
topics: [image-direction]
level: beginner
short_definition: "Instructions identifying elements a supported generator should avoid."
example_prompt: "In the negative prompt, list logos, watermarks, and printed text. Keep the main prompt focused on the plain paper bag."
vague_phrases: ["tell it what I don't want","make sure the picture has no logo"]
ai_mistake: "The generation adds decorative text or branding that the main prompt leaves open."
sources:
  - title: "Google Cloud Imagen prompt and image attribute guide"
    url: "https://cloud.google.com/vertex-ai/generative-ai/docs/image/img-gen-prompt-guide"
    supports: "Negative prompts as a way to specify elements to avoid"
status: reviewed
updated: 2026-12-15
---

## Explanation

A negative prompt tells a generator which details to steer away from. It is like giving a decorator a short list of colors to avoid after showing them a palette.

## Why it exists

A requested scene can bring along familiar but unwanted details. Explicit exclusions help steer models that expose this control.

## Where the name comes from

"Negative" marks exclusions, and "prompt" is the instruction given to the generator. The source does not document the history of the phrase.

## When prompting AI

Check whether the tool has a negative prompt field. List concrete items and verify their absence in the result.
