---
term: "entity interpolation"
slug: entity-interpolation
aliases: ["snapshot interpolation", "network interpolation"]
fields: [game-design]
topics: [multiplayer, networking, game-feel]
level: intermediate
short_definition: "Rendering remote players and objects slightly in the past (typically 50–100 ms) by smoothly interpolating between the two most recent server snapshots."
example_prompt: "Add entity interpolation with a 100ms render delay (two 20Hz server ticks) so remote players glide smoothly at 60–120 FPS instead of teleporting in choppy 20Hz steps."
vague_phrases:
  - "other players look choppy and stutter across the screen at 20 FPS even though my game runs at 120 FPS"
  - "smooth out remote character movement between low-frequency server updates"
  - "buffer two network snapshots and lerp remote entities smoothly between them"
ai_mistake: "An AI snaps remote players directly to each incoming server packet position, making remote movement visibly stutter at the server tick rate."
related: [client-side-prediction, lag-compensation, netcode]
sources:
  - title: "Valve Developer Community — Source Multiplayer Networking"
    url: "https://developer.valvesoftware.com/wiki/Source_Multiplayer_Networking"
    supports: "Entity interpolation buffers recent server snapshots and renders remote entities slightly behind real time so movement interpolates smoothly between updates."
updated: 2026-12-16
---

## Explanation
Entity interpolation intentionally displays other players and moving world objects a tiny slice of time in the past—usually two server tick intervals (for example 100 ms at a 20 Hz server tick rate)—so the client always has two known snapshots (`A` and `B`) and smoothly blends between them at full monitor refresh rate. Think of a live TV broadcast delayed by a few seconds so the station can smooth out any tiny satellite hiccup before it reaches viewers.

## Why it exists
Servers typically broadcast world snapshots 15–60 times per second to save bandwidth, and network packets arrive with uneven jitter. Rendering directly from the latest packet makes remote players teleport in jerky steps; buffering a short interpolation window turns jittery snapshots into butter-smooth motion.

## Where the name comes from
Entity refers to remote networked actors/objects, and interpolation means computing smooth intermediate positions between two known states.

## When prompting AI
Specify a small timestamped snapshot buffer per remote entity, render at `serverTime - interpDelay` (typically `2 * tickInterval`), use spherical linear interpolation (`slerp`) for rotations, and clamp brief extrapolation if a packet drops.
