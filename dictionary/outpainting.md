---
term: outpainting
slug: outpainting
aliases: [image extension, generative expand]
fields: [ai-image-video]
topics: [image-editing, composition]
level: intermediate
short_definition: Generating new picture content beyond the original edges of an image so the canvas gets larger.
example_prompt: "Add outpainting to editor.ts. Starting from the 1024×768 hero.png, add 512 pixels to the right and 256 above. Keep the original pixels and save a 1536×1024 PNG with matching sky and shadows."
vague_phrases:
  - make the picture wider
  - add more background around my image
  - extend the photo past its edges
ai_mistake: An AI resizes or stretches the image, or crops and pads it with blank space, instead of generating new content that matches the existing scene.
related: [inpainting, image-mask, aspect-ratio, image-to-image]
english_example: "I used outpainting to turn the square photo into a wide banner."
sources:
  - title: "OpenAI: DALL·E: Introducing outpainting"
    url: "https://openai.com/index/dall-e-introducing-outpainting/"
    supports: "the 2022 announcement describes extending an image beyond its original borders using its existing visual elements as context"
status: reviewed
updated: 2026-12-16
---

## Explanation
Outpainting fills a new area outside the edges of a picture.
The existing shapes, colors and light give the model clues for the extension.
Imagine placing a landscape photo on a bigger sheet of paper and drawing the landscape into the blank margins.

## Why it exists
A photo has a fixed frame, but a wide banner or a title can need space outside that frame.
Outside the original edges, there are no pixels to resize or recover. The model uses the visible scene to generate a plausible continuation.

## Where the name comes from
"Out" describes where the new painting goes: outside the original frame.
OpenAI used the name when it announced the DALL·E feature in August 2022. The first use of the word is undocumented in the source.

## When prompting AI
Say how many pixels to add and on which sides, and the final size.
If exact preservation matters, ask it to generate the border and composite the original pixels back into the result.
Add a prompt for what should appear in the new area, for example "more of the same sky".
