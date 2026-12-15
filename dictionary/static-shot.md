---
term: "static shot"
slug: static-shot
aliases: ["fixed shot", "locked-off shot"]
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "A view where the camera stays still and keeps the same framing throughout the shot."
example_prompt: "Create a six-second static shot of a bakery window. Keep the frame fixed while the baker sets a tray on the sill."
vague_phrases: ["keep the camera completely still", "let them move while the view stays put"]
ai_mistake: "The view drifts toward the tray as the baker sets it down."
related: [camera-movement, pan]
sources:
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#camera-movements"
    supports: "Fixed camera during a shot"
status: reviewed
updated: 2026-12-16
---

## Explanation

A fixed view can make a small change easy to spot because the scene's edges stay in place. Imagine watching the pavement from a window without moving your head. People can cross the view while its edges stay put.

## Why it exists

Both subject motion and camera motion change what appears over time. A stable view lets the action account for the changes the viewer sees.

## Where the name comes from

Static means still. Fixed and locked-off describe a camera held in place. The source does not date the phrase.

## When prompting AI

Say what moves in the scene and identify a landmark that should hold the same place in the frame.
