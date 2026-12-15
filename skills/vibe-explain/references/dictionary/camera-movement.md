---
term: "camera movement"
slug: camera-movement
aliases: []
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "How the camera’s position or viewing direction changes during a shot."
example_prompt: "Use a slow sideways camera movement from left to right. Keep the product stationary and centered throughout the six-second shot."
vague_phrases: ["make the camera move","sweep the view slowly"]
ai_mistake: "The model moves the product instead of moving the viewpoint around it."
sources:
  - title: "Google Cloud video generation prompt guide"
    url: "https://cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide"
    supports: "Examples of camera movements in generated video"
status: reviewed
updated: 2026-12-15
---

## Explanation

Camera movement changes the view while the scene plays. Imagine walking past a display case while keeping your eyes on one object.

## Why it exists

A request to make a shot feel dynamic can leave it unclear whether the subject moves or the viewer’s perspective changes. Those choices produce different footage.

## Where the name comes from

The name describes the movement of the camera, whether real or simulated. The source does not document the history of the phrase.

## When prompting AI

Name the movement, direction, and speed. State what stays still and where the shot ends.
