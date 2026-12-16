---
term: "auto-exposure"
slug: auto-exposure
aliases: ["eye adaptation", "EV100 exposure", "local exposure"]
fields: [game-design]
topics: [post-processing, lighting, rendering]
level: intermediate
short_definition: "Dynamically adjusting camera brightness over time based on scene luminance—like human pupils adapting when walking from a dark tunnel into bright sunlight."
example_prompt: "Configure auto-exposure using an EV100 histogram clamped between -2 and 12 with a 1.2-second adaptation speed so stepping from a dark bunker into daylight brightens smoothly without blinding whiteout."
vague_phrases:
  - "indoor rooms look pitch black if outdoor sunlight is bright, or outdoors blows out to pure white"
  - "make the camera brighten smoothly when walking into a dark cave"
  - "screen brightness flickers wildly whenever a small bright lamp enters the view"
ai_mistake: "An AI leaves auto-exposure unclamped with instant adaptation speed, causing the entire screen to plunge dark whenever the player glances at a bright sky or flashlight."
related: [hdr-rendering, tone-mapping, bloom]
sources:
  - title: "Unity HDRP Manual — Exposure"
    url: "https://docs.unity3d.com/Packages/com.unity.render-pipelines.high-definition@14.0/manual/Override-Exposure.html"
    supports: "HDR exposure systems measure scene luminance in EV100 units with metering masks and min/max bounds to adapt camera exposure automatically across dark and bright spaces."
updated: 2026-12-16
---

## Explanation
Auto-exposure (or eye adaptation) measures the average brightness of the HDR frame—usually via a luminance histogram that ignores extreme outlier pixels—and smoothly shifts the camera's exposure value (EV100) so both dimly lit interiors and sunlit exteriors stay readable. Think of walking out of a matinee movie theater onto a sunny sidewalk: for a moment everything looks blindingly bright, then your pupils narrow until the street looks comfortable again.

## Why it exists
Real sunlight is thousands of times brighter than indoor lamp light. A single fixed exposure forces you either to make outdoor daylight artificially dim or leave dark rooms completely unreadable.

## Where the name comes from
Auto-exposure comes from cameras that automatically adjust aperture/shutter to match scene brightness; eye adaptation borrows from human vision.

## When prompting AI
Always set explicit `minEV` and `maxEV` clamp bounds (so dark caves still feel dark and bright skies still feel bright), ask for histogram-based metering instead of a simple frame average, and tune separate bright-to-dark and dark-to-bright transition speeds.
