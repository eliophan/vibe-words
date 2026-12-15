---
term: image-to-image
slug: image-to-image
aliases: [img2img, I2I]
fields: [ai-image-video]
topics: [image-generation, image-editing]
level: beginner
short_definition: Generating a new image using an existing picture as the starting point, often with a prompt describing the desired changes.
example_prompt: "Add image-to-image to api/restyle.ts with a Diffusers SDXL pipeline. Accept an uploaded photo and a prompt, start with strength 0.4, and return a PNG. Test with room.png and check whether the furniture stays in place."
vague_phrases:
  - redraw my picture in another style
  - change this image but keep it similar
  - use my photo as a starting point
ai_mistake: An AI may ignore the uploaded picture and run plain text-to-image, or leave the strength setting at its default so the result looks nothing like the input.
related: [text-to-image, inpainting, diffusion-model, controlnet]
english_example: "I used image-to-image on the sketch with low strength, so the pose did not change."
sources:
  - title: "Hugging Face Diffusers: Image-to-image"
    url: "https://huggingface.co/docs/diffusers/using-diffusers/img2img"
    supports: "image-to-image passes an initial image as a starting point plus a prompt; the image is encoded, noise is added, then denoised; strength controls how much the result resembles the initial image"
  - title: "arXiv: SDEdit"
    url: "https://arxiv.org/abs/2108.01073"
    supports: "adding noise to a guided input and then denoising with a diffusion model gives a more realistic result without task-specific training"
status: reviewed
updated: 2026-12-16
---

## Explanation
Image-to-image uses your starting picture to guide a new version.
In a Diffusers pipeline, the strength setting affects how far the result can move from the input.
Think of tracing over a sketch. You can keep most of the lines or redraw large parts of it.

## Why it exists
A photo or sketch already describes where shapes sit and how they relate.
Recreating that layout from words alone asks a model to guess the spatial details again.
One diffusion approach adds noise to the input and then denoises it. A lower noise level generally keeps more of the original.

## Where the name comes from
The first "image" names the input and the second names the output.
The history of the phrase is undocumented in these sources.

## When prompting AI
Give the input file and describe which parts can change.
If your pipeline has a strength setting, try a few values while keeping the prompt and starting seed fixed. For edits limited to one region, ask for inpainting with a mask.
