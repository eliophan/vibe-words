---
term: "backlighting"
slug: backlighting
aliases: ["backlight"]
fields: [ai-image-video]
topics: [image-direction]
level: beginner
short_definition: "Lighting from behind the subject relative to the camera."
example_prompt: "Use backlighting from the sunset to show the cyclist as a clear silhouette against the sky."
vague_phrases: ["put the sun behind the cyclist", "light it from the side farthest from me"]
ai_mistake: "The model lights the cyclist's face and puts the sun in front of the bicycle."
related: [rim-light, lighting]
sources:
  - title: "Backlighting in lighting design"
    url: "https://en.wikipedia.org/wiki/Backlighting_(lighting_design)"
    supports: "Placing light behind a subject relative to the viewer"
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#lighting"
    supports: "Backlighting for a silhouette"
status: reviewed
updated: 2026-12-16
---

## Explanation

Depending on the light that reaches the front, the subject can look like a dark shape or still show some texture. Think of someone standing in a bright doorway while you look at them from a dark room. Their outline stands out against the bright opening.

## Why it exists

The camera sees the side facing away from a rear light. How much fill reaches that side determines whether texture or mainly the outline is visible.

## Where the name comes from

Back describes the source position on the side away from the camera. The sources do not date the term.

## When prompting AI

Name the source and its position. Say whether the front should become a silhouette or still show some detail.
