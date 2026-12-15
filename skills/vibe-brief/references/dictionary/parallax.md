---
term: "parallax"
slug: parallax
sense: "camera and visual depth"
aliases: []
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "The apparent shift between objects at different distances when the viewpoint changes."
example_prompt: "Slide the camera right along a fence with visible parallax. The nearby posts should cross the image faster than the hills behind them."
vague_phrases: ["make the things close up slide faster", "show the layers shifting at different speeds as the camera moves"]
ai_mistake: "The model slides the whole scene as one flat image so the fence never shifts against the hills."
related: [camera-movement, truck-shot]
sources:
  - title: "Parallax"
    url: "https://en.wikipedia.org/wiki/Parallax"
    supports: "Apparent change in relative position as the viewpoint moves"
  - title: "OpenAI Sora 2 prompting guide"
    url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide"
    supports: "A push-in with parallax from foreground objects"
status: reviewed
updated: 2026-12-16
---

## Explanation

A sideways move shows it clearly when near objects pass in front of distant ones. Look at a finger held in front of a wall, then switch which eye is open. The finger appears to shift against the wall.

## Why it exists

A moving viewpoint changes the angle to nearby objects more than the angle to far ones. Those unequal shifts give a cue about distance.

## Where the name comes from

In this use, parallax names a change in apparent position between viewpoints. The sources describe the effect without tracing the name.

## When prompting AI

Give the camera path and name both a near and a far object. State which should travel faster across the frame.
