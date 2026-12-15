---
term: upscaling
slug: upscaling
aliases: [upscale, super-resolution, AI upscaling]
fields: [ai-image-video]
topics: [image-quality, image-editing]
level: beginner
short_definition: Making an image or video larger in pixels, where AI upscalers add new detail to fill the extra pixels.
example_prompt: "Add an upscaling step in pipeline.py: take the 512x512 output, upscale it 4x with the Stable Diffusion x4 upscaler, and save a 2048x2048 PNG."
vague_phrases:
  - make the image sharper and bigger
  - increase the resolution
  - my AI picture is too small and blurry
ai_mistake: An AI resizes with a plain stretch filter, so the picture gets bigger but stays soft, or it runs a creative upscaler that changes faces and details without being told.
related: [diffusion-model, image-to-image, aspect-ratio, text-to-image]
english_example: "Generate small and fast, then upscale only the images you keep."
sources:
  - title: "Wikipedia: Image scaling"
    url: "https://en.wikipedia.org/wiki/Image_scaling"
    supports: "enlarging digital content is called upscaling or resolution enhancement; raster images need a new pixel grid; AI upscalers must invent or recreate details"
  - title: "Hugging Face Diffusers: Super-resolution (Stable Diffusion upscale)"
    url: "https://huggingface.co/docs/diffusers/api/pipelines/stable_diffusion/upscale"
    supports: "the Stable Diffusion upscaler enhances image resolution by a factor of 4 and is text-guided; noise_level trades fidelity against variation"
status: draft
updated: 2026-12-15
---

## Explanation
Upscaling gives an image more pixels, for example from 512 by 512 to 2048 by 2048.
A simple resize only stretches the old pixels, so the picture stays soft.
An AI upscaler looks at the picture and draws fine detail that was not there, like a restorer who repaints a small photo at poster size.

## Why it exists
Image models are slow and memory-hungry at large sizes, so they often generate small images first.
Screens, print and video need more pixels.
A larger image cannot just copy information it never had, so something must create the missing detail.
Because the detail is invented, an upscaler can change faces, text or small objects.

## Where the name comes from
"Up" means more, "scale" means resize, so upscaling is scaling up.
Wikipedia says enlarging digital content is called "upscaling or resolution enhancement".
"Super-resolution" is a related name used in research and in the Diffusers docs.
Who first used the word "upscaling" is not documented in these sources.

## When prompting AI
Give the input size, the target size or factor, and what must not change, such as "keep faces and text identical".
Ask whether to use a faithful upscaler or a creative one that adds detail.
Say to upscale only final picks, since it is costly.
