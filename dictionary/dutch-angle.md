---
term: "Dutch angle"
slug: dutch-angle
aliases: ["canted angle"]
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "A view made by rolling the camera sideways so level lines appear slanted."
example_prompt: "Show an empty station corridor from a slight Dutch angle. The bench and floor lines should slant about ten degrees."
vague_phrases: ["turn the whole view a little sideways", "make the horizon visibly slanted"]
ai_mistake: "The model angles the camera down and leaves the floor lines level."
related: [high-angle-shot, tilt]
sources:
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#camera-angles"
    supports: "Sideways camera slant and its effect on the horizon"
status: reviewed
updated: 2026-12-16
---

## Explanation

Even familiar places can feel unsteady when walls and floor lines lean. Try holding a phone with one corner raised while pointing at a doorway. The doorframe appears to lean.

## Why it exists

A sideways roll changes all the level lines in the view. Moving where the camera points up or down affects different parts of the image.

## Where the name comes from

Canted means slanted. The source uses Dutch angle without documenting the origin of Dutch in this name.

## When prompting AI

Say how far the frame should lean and which straight line makes the slant visible.
