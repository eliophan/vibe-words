---
term: "sound occlusion"
slug: "sound-occlusion"
fields: ["game-design", "ai-image-video"]
topics: ["game-audio", "spatial-audio"]
level: "intermediate"
short_definition: "A change in loudness or tone that makes a sound seem blocked by an object."
example_prompt: "Add sound occlusion to DoorAudio.uasset with a 900 Hz cutoff when the door closes. Test the transition as it opens."
vague_phrases: ["muffle sound through walls", "make the closed door block the music"]
ai_mistake: "An AI may lower the volume based on distance alone, making closed and open doors sound alike."
related: ["audio-prioritization", "audio-ducking"]
sources:
  - title: "Epic Games, Sound Attenuation in Unreal Engine"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/sound-attenuation-in-unreal-engine"
    supports: "Explains how obstacles reduce high frequencies and volume between the listener and the source"
status: reviewed
updated: 2026-12-15
---

## Explanation
A wall between an emitter and the listener can make the sound quieter and less bright. Think of hearing someone talk from the other side of a closed door.

## Why it exists
Distance gives only part of the acoustic picture. If a game ignores intervening surfaces, the same voice can sound equally clear in an open hall and behind a wall.

## Where the name comes from
Occlusion means obstruction. In this audio use, something obstructs the path between the source and the listener. The history of the phrase is undocumented in the source.

## When prompting AI
Give the AI the test for an obstruction, the desired filter or gain change, and the time it should take to blend.
