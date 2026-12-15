---
term: "audio prioritization"
slug: "audio-prioritization"
fields: ["game-design"]
topics: ["game-audio", "audio-mixing"]
level: "intermediate"
short_definition: "Ranking sounds so the audio engine keeps the important ones audible when it reaches a playback limit."
example_prompt: "Set audio prioritization in EnemyAudio.cs so attack warnings outrank footsteps under a 32-voice cap."
vague_phrases: ["keep warning sounds audible", "decide which sound to drop first"]
ai_mistake: "An AI may raise every warning's volume while leaving it eligible to be dropped when the voice pool fills."
related: ["audio-ducking", "sound-occlusion"]
sources:
  - title: "Unity Scripting API, AudioSource.priority"
    url: "https://docs.unity.com/en-us/engine/6000.7/script-reference/unityengine/audiosource/priority"
    supports: "Explains source priority and which voices Unity virtualizes when it reaches its voice limit"
status: reviewed
updated: 2026-12-15
---

## Explanation
The engine can rank warning cues above background footsteps when too many sounds play together. It works like a dispatcher who takes an urgent call first when all lines are busy.

## Why it exists
Mixers have a limited number of voices they can render, and losing a cue can hide a decision the player needed to make. A priority makes it possible to lose low-value sounds first.

## Where the name comes from
Prioritization means ordering by importance. Here the order applies to audio sources. The history of the phrase is undocumented in the source.

## When prompting AI
Name the important cues, the voice limit, and what happens when sounds at the same priority compete.
