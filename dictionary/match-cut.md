---
term: "match cut"
slug: match-cut
aliases: []
fields: [ai-image-video]
topics: [video-direction]
level: beginner
short_definition: "A cut between shots that links them through a shared shape, action, sound, or other detail."
example_prompt: "Match cut from a close view of a round orange slice to a round wall clock. Align both circles at the same size and position."
vague_phrases: ["cut to the next image using the same shape", "switch scenes at the same point in the movement"]
ai_mistake: "The model dissolves the orange into the clock or changes the circle's position between shots."
related: [jump-cut, storyboard]
confused_with:
  - slug: jump-cut
    difference: "A match cut connects similar elements across the cut. A jump cut makes a skip within a continuous scene visible."
sources:
  - title: "Match cut"
    url: "https://en.wikipedia.org/wiki/Match_cut"
    supports: "A transition connecting matching visual or audio elements"
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#cinematic-terms"
    supports: "Match cut as an editing cue"
status: reviewed
updated: 2026-12-16
---

## Explanation

A familiar shape or sound can connect scenes that take place far apart. Think of flipping between two drawings with a circle in exactly the same place. Your eye can follow the circle across the change.

## Why it exists

An abrupt cut can make two scenes feel unrelated. A repeated detail gives viewers something recognizable to carry across the cut.

## Where the name comes from

Match refers to the shared detail. Cut is the instant switch between views. The sources do not date the phrase.

## When prompting AI

Name the feature on each side of the cut. For a visual match, fix its position, scale, or direction before and after the switch.
