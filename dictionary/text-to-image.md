---
term: text-to-image
slug: text-to-image
aliases: [text2img, txt2img, T2I]
fields: [ai-image-video]
topics: [image-generation, image-direction]
level: beginner
short_definition: Generating a new image from a written description alone, with no starting picture.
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
status: draft
updated: 2026-12-15
---

## Explanation
Text-to-image means you give the model only words and it draws a new picture.
Nothing else is needed: no photo, no sketch.
It is like describing a room to a painter on the phone. The painter has never seen it, so every detail comes from your words.

## Why it exists
Making images used to need a camera or drawing skill. People wanted to turn an idea into a picture directly.
The root problem is that language and pictures are very different forms, so the model must learn how words map to visual features.
A model trained on many image and text pairs can do this mapping.
The same description can still give different pictures, because each run starts from different random noise.

## Where the name comes from
The name is a plain description with "to" in the middle: input type "text", output type "image".
The same pattern gives names such as image-to-image and image-to-video.
No source documents who first used the exact phrase, so its history is not documented here.
The Diffusers guide uses the term for generating an image from a text description, also known as a prompt.

## Example
```py
image = pipeline("Astronaut in a jungle, cold color palette, muted colors, detailed, 8k").images[0]
```

## When prompting AI
Say "text-to-image" when no input picture exists.
Add the subject, style, size and a seed if you need to repeat the result.
If you do have a starting picture, say image-to-image instead.
