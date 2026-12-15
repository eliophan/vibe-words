---
term: "truck shot"
slug: truck-shot
aliases: ["camera truck", "truck left", "truck right"]
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "A view made while the camera moves sideways through the scene."
example_prompt: "Truck right past three bakery windows for six seconds. Keep the view mostly square to the building as the window frames pass."
vague_phrases: ["slide the camera sideways", "move the view along the wall without turning"]
ai_mistake: "The model turns the camera from one spot and the window frames barely shift against the display."
related: [camera-movement, dolly-shot, parallax]
confused_with:
  - slug: pan
    difference: "A truck shot moves the camera sideways. A pan turns the view from a fixed spot."
sources:
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#camera-movements"
    supports: "Sideways camera travel, often parallel to a subject"
status: reviewed
updated: 2026-12-16
---

## Explanation

The camera can move alongside a walker and keep their face roughly in the same place. Think of looking sideways out a bus window. Nearby posts pass quickly while buildings farther away move more slowly.

## Why it exists

When the viewpoint moves sideways, near and far objects shift by different amounts. A shot from a fixed spot loses that change in overlap.

## Where the name comes from

In camera directions, truck names sideways camera travel. The source does not explain the history of the term.

## When prompting AI

Name left or right, the path, and what the camera should face as it moves.
