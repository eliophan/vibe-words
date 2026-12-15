---
term: style reference
slug: style-reference
aliases: [style image, image prompt for style, sref]
fields: [ai-image-video]
topics: [image-direction, style]
level: intermediate
short_definition: An example image supplied so a generator copies its look, such as color, texture and mood, rather than its subject.
example_prompt: "Add a style reference input to generate.ts: send brand-moodboard.png with the prompt, and keep the new subject (a coffee cup) while matching the colors and brush texture."
vague_phrases:
  - make it look like this picture
  - same vibe as my moodboard
  - copy the style of this image
ai_mistake: An AI describes the reference in words and pastes it into the prompt, or treats it as the content to copy, so the new image repeats the reference subject instead of only its style.
related: [reference-image, lora, text-to-image, character-consistency]
english_example: "Use the poster as a style reference, but draw a fox instead of the city."
sources:
  - title: "arXiv: IP-Adapter"
    url: "https://arxiv.org/abs/2308.06721"
    supports: "an adapter lets text-to-image diffusion models take an image as a prompt, using separate cross-attention for image and text features; an image can replace elaborate prompt engineering"
  - title: "OpenAI: Image generation guide"
    url: "https://developers.openai.com/api/docs/guides/image-generation"
    supports: "one or more input images can guide a new image through the API"
status: draft
updated: 2026-12-15
---

## Explanation
A style reference is a picture you show the model to say "make the new image look like this".
You want the colors, line quality, lighting or mood, but not the same objects.
It is like giving a tailor a fabric swatch: they copy the material, not the old jacket.

## Why it exists
Style is hard to describe in words. "Soft, dusty, 70s film look" means different things to different models.
A picture carries color, texture and mood in one go, so the model gets exact information.
The root problem is that text prompts compress visual detail, and a reference image gives that detail back.
The IP-Adapter paper says an image prompt avoids elaborate prompt engineering.

## Where the name comes from
The name is a plain description: an image that serves as a reference for style.
Different tools use their own names or flags for it, and no source I opened documents who first used "style reference".
So its history is not documented here.

## When prompting AI
Say "style reference" for the look and keep your subject in the text prompt.
Say "reference image" or character consistency instead if you want the same object or person.
Ask for a strength setting, if the tool has one, and test a few values with the same seed.
