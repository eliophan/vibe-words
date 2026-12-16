---
term: "convolution reverb"
slug: convolution-reverb
aliases: ["reverb zone", "acoustic reverb", "impulse response reverb"]
fields: [game-design]
topics: [audio, immersion, world-building]
level: intermediate
short_definition: "Applying a recorded real-world acoustic impulse response to game sounds so footsteps and voices echo naturally like a cathedral, tunnel, or bedroom."
example_prompt: "Add reverb zones with convolution reverb impulse responses for the concrete subway tunnel (1.8s tail) and carpeted office (0.25s tail), cross-fading wet mix smoothly as the player crosses doorways."
vague_phrases:
  - "footsteps and gunshots sound dry and identical inside a huge stone cave and a tiny closet"
  - "make voices and sound effects echo realistically based on the room the player is standing in"
  - "use real recorded room acoustics instead of harsh metallic synthetic echo"
ai_mistake: "An AI switches reverb presets instantaneously at doorway triggers, causing abrupt audible clicks or cutting off echo tails when the player steps between rooms."
related: [spatial-audio, sound-occlusion, adaptive-music]
sources:
  - title: "Wikipedia — Convolution reverb"
    url: "https://en.wikipedia.org/wiki/Convolution_reverb"
    supports: "Convolution reverb uses recorded impulse responses of physical spaces to recreate their authentic acoustic reverberation digitally."
updated: 2026-12-16
---

## Explanation
Convolution reverb captures the exact acoustic echo of a real room—by recording a sharp starter-pistol clap or sine sweep (an impulse response) inside a cathedral, subway tunnel, or tiled bathroom—and mathematically convolves live game audio with that recording. Placing reverb zones across a level makes the exact same footstep or gunshot sound dry outdoors, crisp in a hallway, and booming inside a cavern. Think of stamping the acoustic shape of a real hall directly onto any dry voice or sound effect.

## Why it exists
Dry studio sound effects feel pasted on top of the video instead of living inside the 3D world. Matching acoustic reflections to room size and wall material anchors audio to the architecture players see.

## Where the name comes from
Convolution is the signal-processing operation that combines the dry audio signal with the room's impulse-response recording.

## When prompting AI
Ask for smooth cross-fade transitions between reverb zones (typically 0.5–1.5 seconds so echo tails never chop off), route shared reverb buses rather than instantiating a separate convolver per sound emitter (to save CPU), and keep UI/music buses dry.
