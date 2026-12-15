---
term: "tilt"
slug: tilt
sense: "camera movement"
aliases: ["camera tilt"]
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "An upward or downward turn of the camera from a fixed position."
example_prompt: "Tilt up from the library doors to the clock over four seconds. Keep the camera on the same spot at street level."
vague_phrases: ["turn the view upward from the doors", "look down slowly without lowering the camera"]
ai_mistake: "The camera rises along the wall and brings nearby ledges into view."
related: [camera-movement, pan]
sources:
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#camera-movements"
    supports: "Up or down rotation from a fixed camera position"
status: reviewed
updated: 2026-12-16
---

## Explanation

The move can reveal a sign above an entrance while preserving the same viewpoint. Think of lifting your chin to read a tall sign while standing still.

## Why it exists

Lifting a camera changes where it sees from. Turning it changes the direction of the view from the same point.

## Where the name comes from

Tilt means to turn from one angle toward another. In this camera move the direction is up or down. The source does not date the usage.

## When prompting AI

Name the first and last objects. Give a duration and say where the camera stays.
