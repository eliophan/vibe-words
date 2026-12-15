---
term: "top-down shot"
slug: top-down-shot
aliases: ["bird's-eye view", "overhead shot"]
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "A view from directly above with the camera pointing straight down."
example_prompt: "Generate a top-down shot of three paint jars in a row. Show their round lids and keep the table edges parallel to the frame."
vague_phrases: ["put the camera right above it", "look straight down at the layout"]
ai_mistake: "The output shows jar sides and makes the row appear diagonal."
related: [high-angle-shot, image-composition]
sources:
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#camera-angles"
    supports: "Directly overhead view and its map-like effect"
status: reviewed
updated: 2026-12-16
---

## Explanation

Looking straight down makes the layout easy to read and gives little view of object sides. Think of standing over a board game to see the whole board at once.

## Why it exists

An angled view makes near objects appear larger and lets them hide parts of the layout. That makes spacing harder to read.

## Where the name comes from

Top-down gives the direction of the view. Bird's-eye view compares it to looking from above like a bird. The source does not date the terms.

## When prompting AI

Specify straight down and describe the desired layout, spacing, and frame alignment.
