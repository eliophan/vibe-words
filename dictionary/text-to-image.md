---
term: text-to-image
slug: text-to-image
aliases: [text2img, txt2img, T2I]
fields: [ai-image-video]
topics: [image-generation, image-direction]
level: beginner
short_definition: Generating a new image from a written description without needing a starting picture.
example_prompt: "Add a text-to-image endpoint in api/generate.ts using Stable Diffusion XL: it takes a prompt, returns a 1024x1024 PNG, and accepts an optional seed."
vague_phrases:
  - make a picture from my words
  - generate an image from a description
  - AI image from text only
ai_mistake: An AI asked for "image generation" may add an input photo or an edit step, or pick a model that only edits, when you only wanted a fresh image from a prompt.
related: [diffusion-model, image-to-image, negative-prompt, seed-image-generation]
english_example: "We use text-to-image for the first draft, then edit the best result."
sources:
  - title: "Hugging Face Diffusers: Text-to-image"
    url: "https://huggingface.co/docs/diffusers/using-diffusers/conditional_image_generation"
    supports: "text-to-image generates an image from a text description called a prompt; common models; height, width, guidance scale, negative prompt and generator parameters"
  - title: "OpenAI: Image generation guide"
    url: "https://developers.openai.com/api/docs/guides/image-generation"
    supports: "images can be created from text prompts through the Image API and the Responses API tool"
status: reviewed
updated: 2026-12-16
---

## Explanation
A written prompt can describe the subject, setting and look of a new image.
Think of describing a room to a painter over the phone. The painter can fill in details you leave open.

## Why it exists
A written description specifies some visual details and leaves many others open.
A text-guided image model learns how words relate to visual features, so it can render a plausible scene from that partial description.
Different runs can fill in the gaps differently.

## Where the name comes from
"Text" names the input, and "image" names the output.
The history of the phrase is undocumented in these sources.

## Example
With a loaded SDXL pipeline:

```python
image = pipeline(
    "An astronaut in a jungle, with cool colors and soft light",
    height=1024,
    width=1024,
).images[0]
```

## When prompting AI
Give the subject, style and output size. If you need to repeat a result, ask to save the seed and model settings.
For a mode that starts from an existing picture, ask for image-to-image.
