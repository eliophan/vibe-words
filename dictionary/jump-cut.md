---
term: "jump cut"
slug: jump-cut
aliases: []
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "An abrupt edit that skips part of a continuous scene, making the subject or action appear to jump."
example_prompt: "Use a jump cut between three stages of packing the parcel. Keep the same overhead frame and switch instantly as the box fills."
vague_phrases: ["skip the bits between steps and stay in the same view", "make the change happen instantly with no transition"]
ai_mistake: "The model fades between stages and hides the distinct skips."
related: [match-cut, static-shot]
confused_with:
  - slug: match-cut
    difference: "A jump cut makes a skip within a continuous scene visible. A match cut connects similar elements across the cut."
sources:
  - title: "Jump cut"
    url: "https://en.wikipedia.org/wiki/Jump_cut"
    supports: "Abrupt edit within a continuous shot that removes footage and creates a visible jump in time"
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#cinematic-terms"
    supports: "Instant outfit changes with the subject and background in the same position"
status: reviewed
updated: 2026-12-16
---

## Explanation

The same person or object suddenly appears farther along in an action. Think of skipping several pages in a flipbook. The next drawing is similar but suddenly farther along.

## Why it exists

Two very similar shots lead viewers to expect continuous action. Skipping a span makes the missing movement visible as a jump.

## Where the name comes from

Jump describes the apparent skip in action or time. Cut names the switch. The sources do not date the phrase.

## When prompting AI

Specify the exact before and after states. Keep the same framing and name which changes should happen instantly.
