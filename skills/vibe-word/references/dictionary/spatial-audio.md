---
term: "spatial audio"
slug: spatial-audio
aliases: ["HRTF", "3D audio", "ambisonics", "binaural audio"]
fields: [game-design]
topics: [audio, 3d-graphics, immersion]
level: beginner
short_definition: "Positioning sound sources in 3D space using distance attenuation and HRTF filters so players hear whether sounds are behind, above, or beside them."
example_prompt: "Configure 3D spatial audio with HRTF binaural processing, logarithmic distance rolloff between 2m and 40m, and occlusion filtering so footsteps behind a wall sound muffled and directional on headphones."
vague_phrases:
  - "enemy footsteps sound equally loud from everywhere instead of telling me which direction they are"
  - "make headphones tell the difference between a sound above, behind, and in front of the player"
  - "3D directional audio with realistic distance falloff"
ai_mistake: "An AI uses plain left/right stereo panning without HRTF or distance rolloff, leaving front-versus-back and above-versus-below sounds indistinguishable."
related: [convolution-reverb, sound-occlusion, audio-ducking, audio-prioritization]
sources:
  - title: "Wikipedia — 3D audio effect"
    url: "https://en.wikipedia.org/wiki/3D_audio_effect"
    supports: "3D spatial audio applies head-related transfer functions (HRTF) and spatial cues so listeners perceive sound sources at specific directions, elevations, and distances in 3D space."
updated: 2026-12-16
---

## Explanation
Spatial audio places every sound emitter at a 3D coordinate in the game world and filters it using distance rolloff, stereo timing delays, and head-related transfer functions (HRTF)—mathematical filters modeling how human ears and shoulders shape sound coming from front, back, left, right, above, or below. On headphones, players can pinpoint footsteps behind them or a helicopter overhead without looking. Think of closing your eyes in a busy park: your ears instantly tell you whether a dog barked behind your left shoulder or across the lawn.

## Why it exists
Simple left-right stereo panning cannot distinguish sounds directly in front from sounds directly behind, nor convey height or realistic distance. True 3D spatialization gives players crucial gameplay awareness and deep immersion.

## Where the name comes from
Spatial means existing in 3D space rather than flat 2-channel stereo.

## When prompting AI
Ask for HRTF binaural spatialization (such as Web Audio `PannerNode` with `panningModel = 'HRTF'` or Steam Audio/FMOD/Wwise), give concrete min/max rolloff distances, and pair with sound occlusion so sounds behind solid walls lose high frequencies.
