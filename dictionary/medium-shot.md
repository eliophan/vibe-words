---
term: "medium shot"
slug: medium-shot
aliases: []
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "A view that typically frames a person from around the waist up."
example_prompt: "Use a medium shot of a barista holding a mug at chest height. Keep both hands and the face visible."
vague_phrases: ["show her from the waist up", "show his face and what his hands are doing"]
ai_mistake: "The model crops out the hands or puts the face too far away to read."
related: [shot-size, close-up]
sources:
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#camera-angles"
    supports: "Waist-up framing for people"
status: reviewed
updated: 2026-12-16
---

## Explanation

This framing leaves room for gestures without putting the person far away. Think of talking to someone across a counter where you can see their face and what they are holding.

## Why it exists

Faces and gestures need space, especially when people talk while handling objects. A tight crop may hide half of the action.

## Where the name comes from

Medium describes a middle framing between tight and wide views. The source does not date the phrase.

## When prompting AI

For people, set the lower edge around the waist and name any hand gestures or objects that must fit.
