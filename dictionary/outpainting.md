---
term: outpainting
slug: outpainting
aliases: [image extension, generative expand]
fields: [ai-image-video]
topics: [image-editing, composition]
level: intermediate
short_definition: Generating new picture content beyond the original edges of an image so the canvas gets larger.
example_prompt: "Add outpainting to editor.ts: extend hero.png 512px to the right and 256px up, using the existing sky and shadows as context, and save a 1536x1024 result."
vague_phrases:
  - make the picture wider
  - add more background around my image
  - extend the photo past its edges
ai_mistake: An AI resizes or stretches the image, or crops and pads it with blank space, instead of generating new content that matches the existing scene.
related: [inpainting, image-mask, aspect-ratio, image-to-image]
english_example: "I used outpainting to turn the square photo into a wide banner."
sources:
  - title: "Wikipedia: DALL-E"
    url: "https://en.wikipedia.org/wiki/DALL-E"
    supports: "inpainting and outpainting use context from the image to fill or extend areas following a prompt; outpainting extends an image past its original edges; cites OpenAI's 31 August 2022 post introducing outpainting"
  - title: "Hugging Face Diffusers: Inpainting"
    url: "https://huggingface.co/docs/diffusers/using-diffusers/inpaint"
    supports: "inpainting uses a mask where white pixels are filled in by the prompt and black pixels are kept"
status: draft
updated: 2026-12-15
---

## Explanation
Outpainting makes an image bigger by inventing what lies outside its borders.
The model looks at the shapes, colors and light near the edge and continues them.
It is like a photo that someone tore a strip off: you draw the missing strip so it matches.

## Why it exists
Real images have a fixed frame, but people often need another shape: a wide banner from a square photo, or room above a head for a title.
Stretching the picture distorts it, and cropping loses content.
The root problem is that the missing area has no pixels at all, so something must create believable ones.
A generative model can guess them from the visible context.

## Where the name comes from
The name pairs "out" with "painting", the opposite of inpainting, which fills inside an image.
Wikipedia's DALL-E article describes outpainting as extending an image past its original edges and cites an OpenAI post titled "DALL·E: Introducing Outpainting" dated 31 August 2022.
That does not make OpenAI the proven coiner of the word, and no source here documents who first used it.

## When prompting AI
Say how many pixels to add and on which sides, and the final size.
Ask it to keep the original pixels unchanged and generate only the new border.
Add a prompt for what should appear in the new area, for example "more of the same sky".
