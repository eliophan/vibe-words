---
term: "time-lapse"
slug: time-lapse
aliases: ["time lapse"]
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "A technique that shows a long period passing quickly by playing spaced-out images in sequence."
example_prompt: "Make a six-second time-lapse of a shadow crossing a fixed kitchen table from morning to afternoon. Keep the table in place."
vague_phrases: ["show the whole afternoon in a few seconds", "make the clouds move like hours are passing quickly"]
ai_mistake: "The clip changes the lighting once and misses the gradual path of the shadow."
related: [slow-motion, frame-rate]
sources:
  - title: "Time-lapse photography"
    url: "https://en.wikipedia.org/wiki/Time-lapse_photography"
    supports: "Capturing frames at spaced intervals and playing them back faster so time appears compressed"
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#temporal-elements"
    supports: "Time-lapse pacing and a city changing from day to night"
status: reviewed
updated: 2026-12-16
---

## Explanation

Imagine taking one photo of your windowsill each hour, then flipping quickly through the photos. You can see the light move.

## Why it exists

Slow changes are hard to notice in normal playback. Sampling the view at intervals makes each visible step cover more time.

## Where the name comes from

Time is what passes between images. Lapse means an interval or passage. The sources do not date the term.

## When prompting AI

State the original span, the clip length, and the changes you want to see. Name any objects the view should hold in place.
