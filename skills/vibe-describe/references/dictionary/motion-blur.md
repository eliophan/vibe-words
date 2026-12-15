---
term: "motion blur"
slug: motion-blur
aliases: []
fields: [ai-image-video]
topics: [image-direction]
level: beginner
short_definition: "A streak or softening that appears when the subject or camera moves while a frame is captured."
example_prompt: "Add light motion blur to the spinning bicycle spokes. Keep the bicycle frame and the pavement sharp."
vague_phrases: ["give the spinning parts a little streak", "make the movement show without blurring everything"]
ai_mistake: "The model softens the whole bicycle like a missed focus, including its stationary frame."
related: [slow-motion, whip-pan]
sources:
  - title: "Motion blur"
    url: "https://en.wikipedia.org/wiki/Motion_blur"
    supports: "Apparent streaking of moving objects caused by movement during a single exposure"
  - title: "Google Cloud Imagen prompt and image attribute guide"
    url: "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/img-gen-prompt-guide#photography-modifiers"
    supports: "Motion blur as a photography modifier and an example from a moving car"
  - title: "OpenAI Sora 2 prompting guide"
    url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide"
    supports: "Motion blur as a style cue"
status: reviewed
updated: 2026-12-16
---

## Explanation

Think of the soft arc you see when you wave a hand quickly in front of your face. You can still see the room clearly.

## Why it exists

A frame can register light from several positions while something moves. Those positions overlap and show the direction of the motion.

## Where the name comes from

Motion is the movement, and blur is the loss of a sharp edge. The sources show the effect without dating the name.

## When prompting AI

Name the moving part, the direction, and how far the streak should extend. Specify which objects should stay sharp.
