---
term: "shallow depth of field"
slug: shallow-depth-of-field
aliases: ["shallow focus", "shallow DOF"]
fields: [ai-image-video]
topics: [image-direction]
level: beginner
short_definition: "A focus setup where a narrow range of distances appears sharp."
example_prompt: "Use shallow depth of field in a close-up of a watch. Keep the hands sharp and soften the shelf behind it."
vague_phrases: ["make the watch sharp but blur the room", "only keep the front bottle in focus"]
ai_mistake: "The model renders the background labels as sharply as the watch face."
related: [deep-depth-of-field, bokeh, rack-focus]
confused_with:
  - slug: bokeh
    difference: "Shallow depth of field describes how little stays sharp. Bokeh describes how the blurred areas look."
sources:
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#lens-and-optical-effects"
    supports: "A narrow range stays sharp while nearer or farther areas blur"
  - title: "OpenAI Sora 2 prompting guide"
    url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide"
    supports: "Shallow focus isolates the subject"
status: reviewed
updated: 2026-12-16
---

## Explanation

The eyes can look crisp while a backdrop a few steps farther away looks soft. Think of reading a sticker on a window and seeing the street behind it go soft. Only a small range around the sticker needs to look sharp.

## Why it exists

A frame can contain several competing details. Keeping a narrow range of distances sharp gives the eye fewer places to look first.

## Where the name comes from

Depth means distance into the scene. Shallow says that the sharp part spans a small range. The sources do not date the phrase.

## When prompting AI

Specify the exact part to keep sharp and say which foreground or background objects should soften.
