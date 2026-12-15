---
term: "shot size"
slug: shot-size
aliases: []
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "How much of the subject and its surroundings a shot includes."
example_prompt: "Use a wide shot at the start, then change the shot size to a close-up of the dial for the final shot."
vague_phrases: ["start farther back","zoom in on the important bit"]
ai_mistake: "The model shows the dial too small to read or cuts out the setting before it has been established."
sources:
  - title: "Google Cloud video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#camera-angles"
    supports: "Wide, medium, and close-up framings and how much of the scene each shows"
status: reviewed
updated: 2026-12-15
---

## Explanation

Shot size tells the viewer how much of a scene to see. Think of seeing a whole storefront from across the road and then seeing only its door handle.

## Why it exists

A shot has limited space. Showing the setting gives context, while filling the frame with a detail makes that detail easier to read.

## Where the name comes from

"Shot" means one continuous view, and "size" describes how much of the subject fills that view. The source does not document the history of the phrase.

## When prompting AI

Name a wide shot, medium shot, or close-up and state what must be visible within the edges.
