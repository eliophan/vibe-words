---
term: "rack focus"
slug: rack-focus
aliases: ["focus pull"]
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "A shift in what looks sharp from one distance to another during a continuous shot."
example_prompt: "Rack focus from the house key in the foreground to the closed door behind it over two seconds. Use a fixed camera."
vague_phrases: ["start focused on the key then make the door clear", "switch what is sharp without cutting"]
ai_mistake: "The model cuts to the door or moves the camera forward to show it."
related: [shallow-depth-of-field, camera-movement]
sources:
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#lens-and-optical-effects"
    supports: "A focus shift between depths during one continuous shot"
status: reviewed
updated: 2026-12-16
---

## Explanation

Think of looking at a smudge on a window and then at a tree beyond it. Your attention shifts as the sharp details change.

## Why it exists

When several distances share one frame, a focus change can direct attention while preserving the visible relationship between them.

## Where the name comes from

Focus names what the lens renders sharp. The source explains the technique and gives no history for the word rack in this phrase.

## When prompting AI

Give the first sharp subject, the second sharp subject, and the time of the change. Say if the framing should stay fixed.
