---
term: "audio ducking"
slug: "audio-ducking"
fields: ["game-design", "ai-image-video"]
topics: ["game-audio", "audio-mixing"]
level: "intermediate"
short_definition: "Temporarily lowering one sound or mix when another sound plays."
example_prompt: "Add audio ducking in MainMixer so dialogue lowers Music by 8 dB with a 50 ms attack and a 300 ms release."
vague_phrases: ["turn music down when someone speaks", "lower the background under dialogue"]
ai_mistake: "An AI may turn the music down permanently or restore it as soon as the first of two overlapping lines ends."
related: ["audio-prioritization", "hit-confirmation-shooter"]
sources:
  - title: "Unity Manual, Audio Mixer Inspectors"
    url: "https://docs.unity.com/en-us/engine/6000.7/manual/audio/mixer/inspectors"
    supports: "Explains Duck Volume and reducing one mixer signal in response to another"
status: reviewed
updated: 2026-12-15
---

## Explanation
The dialogue signal tells the mixer to lower the music, then the music returns when the dialogue stops. It is like turning the radio down to hear a passenger speak.

## Why it exists
Both signals may sound clear alone but compete when they play together. A temporary level change helps the listener hear a foreground cue while retaining the rest of the mix.

## Where the name comes from
The background level ducks, or dips, under the foreground sound. The history of the audio term is undocumented in the source.

## When prompting AI
Specify which signal triggers the dip, which group gets quieter, and the depth and timing of the change.
