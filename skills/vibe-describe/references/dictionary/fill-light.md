---
term: "fill light"
slug: fill-light
aliases: []
fields: [ai-image-video]
topics: [image-direction]
level: beginner
short_definition: "Secondary light that brightens areas left in shadow by the main light."
example_prompt: "Add a weak fill light from camera right so the dark side of the backpack still shows its stitching."
vague_phrases: ["lighten the dark side a little", "let me see into the shadows without making it flat"]
ai_mistake: "The model brightens the whole backpack evenly and erases the shape from the main shadow."
related: [key-light, lighting]
sources:
  - title: "OpenAI Sora 2 prompting guide"
    url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide"
    supports: "Soft window light with warm lamp fill and a cool edge"
  - title: "Key light"
    url: "https://en.wikipedia.org/wiki/Key_light"
    supports: "Use of fill light to soften shadows from the key"
status: reviewed
updated: 2026-12-16
---

## Explanation

A little fill makes details visible on the dark side while preserving the stronger light's direction. Think of holding a white sheet next to a mug so it bounces light back onto the shaded side.

## Why it exists

The main light may leave some details too dark to see. A weaker second source can make them visible while keeping the main lighting direction clear.

## Where the name comes from

Fill describes adding light to an area the main source leaves in shadow. The sources do not date the name.

## When prompting AI

Name the dark detail you want to recover and say how strong the fill should be relative to the key.
