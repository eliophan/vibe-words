---
term: style reference
slug: style-reference
aliases: [style image]
fields: [ai-image-video]
topics: [image-direction, style]
level: intermediate
short_definition: An example image supplied to guide the colors, texture or overall look of a newly generated image.
example_prompt: "In generate.py, add a style reference using SDXL with IP-Adapter and InstantStyle. Use brand-moodboard.png for the look and generate a blue coffee cup. Check the brush texture and whether any subjects from the moodboard appear."
vague_phrases:
  - make it look like this picture
  - same vibe as my moodboard
  - copy the style of this image
ai_mistake: An AI describes the reference in words and pastes it into the prompt, or treats it as the content to copy, so the new image repeats the reference subject instead of only its style.
related: [reference-image, lora, text-to-image, character-consistency]
english_example: "Use the poster as a style reference, but draw a fox instead of the city."
sources:
  - title: "Hugging Face Diffusers: IP-Adapter, style and layout control"
    url: "https://huggingface.co/docs/diffusers/using-diffusers/ip_adapter"
    supports: "shows using a style image with InstantStyle to guide color, texture and overall feel while controlling content and layout separately"
status: reviewed
updated: 2026-12-16
---

## Explanation
A style reference shows a generator the look you want, such as a palette, brush texture or lighting.
The new image can show a different subject. How much of the reference carries over depends on the tool and settings.
Think of giving a tailor a fabric swatch for a new jacket design.

## Why it exists
A phrase such as "faded film look" leaves the colors and texture open to interpretation.
An example image provides those visual details. A tool with style-specific controls can use them while giving the prompt room to define a new subject.

## Where the name comes from
A reference is an example to work from, and style names the visual qualities you want it to guide.
The history of the phrase is undocumented in these sources.

## When prompting AI
Name the reference file, the visual qualities to carry over and the subject to generate.
If the tool offers a style strength, compare a few settings with the same prompt and seed. Check for unwanted objects or layout copied from the reference.
