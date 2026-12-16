---
term: "rollback netcode"
slug: rollback-netcode
aliases: ["GGPO", "deterministic rollback", "input rollback"]
fields: [game-design]
topics: [multiplayer, networking, combat]
level: advanced
short_definition: "Predicting remote players' inputs immediately and, if a late packet differs, silently rolling back to an earlier saved state and fast-forwarding to the current frame."
example_prompt: "Implement deterministic rollback netcode with a 1-frame fixed input delay and up to 7 frames of state snapshots so peer-to-peer fighting matches stay crisp and responsive across 120ms ping."
vague_phrases:
  - "delay-based online netcode freezes and stutters whenever the opponent's ping spikes"
  - "fighting-game networking where inputs feel instant even across long distances"
  - "save simulation state snapshots and re-simulate frames when a remote input arrives late"
ai_mistake: "An AI uses nondeterministic floating-point physics or ties rendering directly to simulation ticks, causing desyncs and audio glitches during rollbacks."
related: [client-side-prediction, server-reconciliation, fixed-timestep, netcode]
sources:
  - title: "Wikipedia — GGPO"
    url: "https://en.wikipedia.org/wiki/GGPO"
    supports: "GGPO pioneered rollback netcode, predicting remote inputs locally and rolling back and re-simulating frames seamlessly when delayed packets disagree."
updated: 2026-12-16
---

## Explanation
Rollback netcode keeps fast action and fighting games feeling offline-crisp by assuming each remote player keeps holding their last known input whenever a packet has not arrived yet. Every frame's complete simulation state is snapshotted into a small ring buffer; if a remote input arrives 3 frames later and turns out to differ, the engine rolls back to that past snapshot, inserts the real input, and silently re-simulates 3 frames in under a millisecond before drawing the current frame. Think of writing a diary in pencil while waiting for your friend's text—most seconds nothing changed, and if they did something unexpected you erase three lines and update them instantaneously.

## Why it exists
Traditional delay-based netcode stalls the whole game waiting for every player's packet before advancing a frame, turning even mild jitter into sluggish, underwater controls. Rollback trades rare tiny visual corrections for rock-solid local input timing.

## Where the name comes from
Named after rolling the game simulation back to an earlier frame snapshot whenever a predicted remote input turns out wrong.

## When prompting AI
Require a strictly deterministic simulation (fixed-point or consistent math, seeded RNG, fixed timestep), clean state serialization for fast snapshot/restore, and separation between simulation ticks and visual/audio triggers so rollbacks do not double-play sound effects.
