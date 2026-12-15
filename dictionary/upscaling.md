---
term: upscaling
slug: upscaling
aliases: [upscale, AI upscaling]
fields: [ai-image-video]
topics: [image-quality, image-editing]
level: beginner
short_definition: Increasing the pixel dimensions of an image or video, using methods that may estimate additional detail.
example_prompt: "Add an upscaling step to pipeline.py using the Stable Diffusion x4 upscaler. Use preview.png at 128×128, save a 512×512 PNG, and compare the sign lettering against the source."
vague_phrases:
  - make the image sharper and bigger
  - increase the resolution
  - my AI picture is too small and blurry
ai_mistake: An AI may change the aspect ratio or apply a generative upscaler that alters faces or lettering when the task calls for preserving them.
related: [diffusion-model, image-to-image, aspect-ratio, text-to-image]
english_example: "Generate small and fast, then upscale only the images you keep."
sources:
  - title: "Wikipedia: Image scaling"
    url: "https://en.wikipedia.org/wiki/Image_scaling"
    supports: "calls enlargement upscaling and explains how different interpolation methods fill a larger pixel grid"
  - title: "Hugging Face Diffusers: Stable Diffusion x4 upscaler"
    url: "https://huggingface.co/docs/diffusers/api/pipelines/stable_diffusion/upscale"
    supports: "documents a text-guided pipeline for increasing the resolution of an input image by a factor of four"
  - title: "Stability AI: Stable Diffusion x4 Upscaler model card"
    url: "https://huggingface.co/stabilityai/stable-diffusion-x4-upscaler"
    supports: "shows a usage example with an input resized to 128 by 128"
status: reviewed
updated: 2026-12-16
---

## Explanation
Upscaling puts an image onto a larger pixel grid.
A conventional resize estimates new pixels from nearby ones. An AI upscaler can also predict plausible detail, like an illustrator redrawing a small sketch at poster size.

## Why it exists
A small source image has too few samples for a large display or print.
A larger grid needs values for the pixels between the original samples. Interpolation can fill them from nearby values, while generative methods can guess finer details and sometimes alter them.

## Where the name comes from
"Up" means an increase, and "scale" refers to changing the size.
Super-resolution is a related term for methods that aim to reconstruct a higher-resolution image. The history of the word "upscaling" is undocumented in these sources.

## When prompting AI
Specify the input size, target size and whether the aspect ratio should stay fixed.
Say whether to resize the image or use a model to estimate fine details. Check details such as faces and lettering after a generative pass.
