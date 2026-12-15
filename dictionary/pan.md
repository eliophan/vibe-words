---
term: "pan"
slug: pan
sense: "camera movement"
aliases: ["camera pan"]
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "A left or right turn of the camera from a fixed position."
example_prompt: "Pan right from the ticket booth to the station clock over four seconds. Keep the camera at the same spot."
vague_phrases: ["turn the camera to the right without moving it", "start here and sweep the view sideways"]
ai_mistake: "The camera slides past the booth and changes how it overlaps the clock."
related: [camera-movement, tilt]
confused_with:
  - slug: truck-shot
    difference: "A pan turns the view from a fixed spot. A truck shot moves the camera sideways."
sources:
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#camera-movements"
    supports: "Left or right rotation from a fixed camera position"
status: reviewed
updated: 2026-12-16
---

## Explanation

A pan can take you from one object to the next in a single continuous move. Think of turning your head to follow a bus while keeping your feet planted.

## Why it exists

A sideways reveal can come from turning or moving. Moving the viewpoint changes how close and distant objects line up.

## Where the name comes from

In camera work, pan names a sideways turn from a fixed position. The source does not explain the history of the word.

## When prompting AI

Name the direction, start and end objects, and duration. Ask the camera to pivot in place.
