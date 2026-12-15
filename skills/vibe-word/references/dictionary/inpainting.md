---
term: "inpainting"
slug: inpainting
aliases: []
fields: [ai-image-video]
topics: [image-editing]
level: intermediate
short_definition: "Generating replacement content inside a selected part of an existing image."
example_prompt: "Use inpainting to remove the cable inside the mask and extend the desk grain through the edited area."
vague_phrases: ["erase the cable cleanly","fill the hole after removing the object"]
ai_mistake: "The tool regenerates the whole desk or leaves a visible patch where the cable was."
sources:
  - title: "Hugging Face Diffusers inpainting guide"
    url: "https://huggingface.co/docs/diffusers/using-diffusers/inpaint"
    supports: "Inpainting fills or replaces selected parts of an image"
status: reviewed
updated: 2026-12-15
---

## Explanation

Inpainting fills in part of a picture using the rest as context. It is like patching a small tear in patterned wallpaper so the pattern still lines up.

## Why it exists

Deleting part of an image leaves a hole that may cross shadows, edges, or textures. The replacement needs to follow those surrounding details.

## Where the name comes from

The name combines "in" and "painting," describing painting into a selected area. The source does not document the history of the term.

## When prompting AI

Describe what should fill the edit and which edges or textures need to continue across it.
