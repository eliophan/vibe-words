---
term: image-to-image
slug: image-to-image
aliases: [img2img, I2I]
fields: [ai-image-video]
topics: [image-generation, image-editing]
level: beginner
short_definition: Generating a new image from a prompt plus an existing picture that serves as the starting point.
example_prompt: "Add an image-to-image mode in api/restyle.ts: take the uploaded photo and a prompt, set strength to 0.4 so the layout stays, and return a PNG."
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
status: draft
updated: 2026-12-15
---

## Explanation
Image-to-image starts from a picture you give, not from pure noise, and changes it using your prompt.
A key setting, `strength`, says how far the result may move away from your picture.
It is like tracing paper: a light touch keeps your lines, a heavy hand redraws almost everything.

## Why it exists
Often you already have a layout, a sketch or a photo and only want a new style or more detail.
Starting from random noise throws that information away, and the model may produce a very different composition.
Image-to-image keeps the information by adding only some noise to your picture and then denoising it.
Less noise means more of your original survives.

## Where the name comes from
The name is a plain description: "image" as input, "to", "image" as output.
No source documents who first used the exact phrase, so its history is not documented here.
The SDEdit paper describes the idea of adding noise to a guide image and then denoising it.

## When prompting AI
Say "image-to-image" and give the input file, the prompt and a `strength` value, such as 0.3 for small changes or 0.8 for big ones.
Ask the AI to keep the same seed while you tune strength, so you compare fairly.
For changing only one region, say inpainting instead.
