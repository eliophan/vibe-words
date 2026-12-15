---
term: "mask"
slug: image-mask
aliases: ["image mask"]
fields: [ai-image-video]
topics: [image-editing]
level: beginner
short_definition: "A marked region that tells an image editor where an edit may apply."
example_prompt: "Apply the mask only to the blank label and replace it with pale green. Compare the cap and background with the original."
vague_phrases: ["change only the label","leave the other pixels alone"]
ai_mistake: "The editor recolors the bottle or changes the background while editing the label."
sources:
  - title: "Hugging Face Diffusers inpainting guide"
    url: "https://huggingface.co/docs/diffusers/using-diffusers/inpaint"
    supports: "A mask selects the region to repaint"
status: reviewed
updated: 2026-12-15
---

## Explanation

A mask marks the portion of an image involved in an edit. Think of painter’s tape keeping a new color inside one part of a wall.

## Why it exists

An instruction like “change the label” can leave its exact edge unclear. A marked area gives the tool a more precise boundary.

## Where the name comes from

"Mask" refers to covering or screening parts of the image during an operation. The source does not document the history of the term.

## When prompting AI

Name the region, attach a mask in the format your tool expects, and check the nearby edges.
