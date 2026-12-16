---
term: "SSAO"
slug: ssao
aliases: ["screen-space ambient occlusion", "HBAO+", "GTAO", "horizon-based occlusion"]
fields: [game-design]
topics: [lighting, shadows, rendering]
level: intermediate
short_definition: "A real-time post-processing pass that approximates crevice darkening using only the camera's depth and normal buffers rather than full 3D scene geometry."
example_prompt: "Enable SSAO with a 0.6-meter sample radius, bilateral blur to remove grain, and falloff fading so dark halos do not appear around foreground characters against the sky."
vague_phrases:
  - "add real-time corner darkening without baking textures"
  - "crevice shadows look noisy or create dark outlines around characters"
  - "fast screen-space crevice shading for moving objects"
ai_mistake: "An AI sets the SSAO radius or intensity too high without depth-aware blurring, producing noisy stippling and dark glowing halos around foreground silhouettes."
related: [ambient-occlusion, deferred-rendering, ray-traced-shadows]
sources:
  - title: "LearnOpenGL — SSAO"
    url: "https://learnopengl.com/Advanced-Lighting/SSAO"
    supports: "SSAO computes approximate ambient occlusion per screen pixel by sampling neighboring depths in a hemisphere oriented around the surface normal from the G-buffer, followed by a blur pass."
updated: 2026-12-16
---

## Explanation
Screen-space ambient occlusion (SSAO)—along with newer horizon-based variants like HBAO+ and GTAO—calculates contact darkening on the fly by checking the depth buffer around each visible pixel to see if neighboring geometry sits closer to the camera. Because it runs purely on the 2D screen image, it works automatically on moving characters, foliage, and dynamic props without any baking. Think of estimating how deep a dent is by running a finger over a relief map of what the camera sees, rather than scanning the entire 3D room.

## Why it exists
Baked AO cannot react when a crate slides next to a wall or a character crouches on the floor, and true ray-traced AO is too heavy for many GPUs. Screen-space approximations deliver believable dynamic contact shadows at a small, predictable frame cost.

## Where the name comes from
SSAO is an acronym for Screen-Space Ambient Occlusion—ambient occlusion computed in 2D screen space from rendered depth data.

## When prompting AI
Specify the sample radius, intensity, and a depth-aware (bilateral) blur pass so edges stay sharp, and ask the AI to clamp distance falloff to prevent dark halos around objects sitting far in front of a background wall.
