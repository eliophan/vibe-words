---
term: "slow motion"
slug: slow-motion
aliases: ["slow-motion"]
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "An effect that makes an action appear to take longer than it does in real time."
example_prompt: "Show the moment a glass bead lands in a bowl of water in slow motion. Show the crown of droplets forming and falling over three seconds."
vague_phrases: ["make the splash take longer on screen", "let me see each part of the jump as it happens"]
ai_mistake: "The model keeps the splash brief and adds a long pause afterward."
related: [frame-rate, time-lapse]
sources:
  - title: "Slow motion"
    url: "https://en.wikipedia.org/wiki/Slow_motion"
    supports: "Effect in which time and motion appear slowed down compared to real time"
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#temporal-elements"
    supports: "Slow motion as a pacing choice"
  - title: "OpenAI Sora 2 prompting guide"
    url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide"
    supports: "Slow motion used on one action beat"
status: reviewed
updated: 2026-12-16
---

## Explanation

Think of replaying a clip on your phone at half speed. You get more time to see the details between the start and end.

## Why it exists

A quick movement may end before viewers can follow the important changes. Spreading those changes over more playback time makes them readable.

## Where the name comes from

The phrase describes motion that plays back slowly. The sources do not date the phrase.

## When prompting AI

Name the action to slow, its start and end, and the details to reveal during that extra time.
