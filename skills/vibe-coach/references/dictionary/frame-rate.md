---
term: "frame rate"
slug: "frame-rate"
aliases: ["FPS", "frames per second", "framerate"]
fields: ["game-design", "ai-image-video", "frontend-ui", "testing-debugging"]
topics: ["rendering", "performance"]
level: "beginner"
short_definition: "How many distinct images a system presents or captures in a unit of time."
example_prompt: "Measure frame rate in ArenaReplay.cs. Report median and 95th-percentile frame time over a fixed 60-second capture at 1080p."
vague_phrases: ["how many pictures per second", "measure how smooth the game runs"]
ai_mistake: "An AI may report the display refresh rate when the game is rendering fewer frames per second."
related: ["tick-rate", "game-feel"]
sources:
  - title: "Wikipedia, Frame rate"
    url: "https://en.wikipedia.org/wiki/Frame_rate"
    supports: "Defines frames per second as the rate at which consecutive images are presented or captured"
status: reviewed
updated: 2026-12-15
---

## Explanation
A game at 60 frames per second supplies about 60 new images each second. It is like flipping through a stack of drawings faster to make the motion look smoother.

## Why it exists
A moving scene can only show new positions when another image becomes available. The spacing between images determines how often motion updates and how visible delays feel.

## Where the name comes from
A frame is one image in a sequence. Rate is how often they occur, and FPS stands for frames per second.

## When prompting AI
Use FPS with a target resolution, hardware, and repeatable scene. Ask for frame times as well, since brief slow frames can be visible even when the average rate is high.
