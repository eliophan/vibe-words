---
term: "frame data"
slug: frame-data
aliases: ["startup active recovery", "cancel window", "i-frames", "invincibility frames"]
fields: [game-design]
topics: [combat, game-feel, animation]
level: intermediate
short_definition: "The exact frame counts splitting an attack or dodge into startup (wind-up), active (hitbox live), and recovery (cool-down) phases, plus cancel and invincibility windows."
example_prompt: "Define explicit 60-FPS frame data for the light and heavy sword attacks (light: 6 startup / 4 active / 10 recovery, cancelable into dodge on frame 14; heavy: 16 startup / 6 active / 22 recovery) instead of tying hitboxes to arbitrary timers."
vague_phrases:
  - "attacks feel mushy because damage triggers too early or the player is locked in place too long after swinging"
  - "define exact wind-up, hit-active, and cool-down timings plus dodge invincibility windows"
  - "let players cancel the end of an attack animation into a dodge or combo cleanly"
ai_mistake: "An AI leaves a weapon hitbox active for the entire swing animation—including wind-up and follow-through—so enemies take damage before the sword even moves forward."
related: [hurtbox, hitbox, hitstop, fixed-timestep]
sources:
  - title: "Wikipedia — Fighting game"
    url: "https://en.wikipedia.org/wiki/Fighting_game"
    supports: "Action and fighting games structure moves into discrete frame-timed startup, active, and recovery phases to govern fairness, responsiveness, and cancel windows."
updated: 2026-12-16
---

## Explanation
Frame data breaks every combat move or dodge into exact tick-aligned phases (usually counted at 60 FPS): **Startup** (telegraphed wind-up before damage can land), **Active** (the brief window when the hitbox actually deals damage), and **Recovery** (vulnerable cool-down afterward), alongside **cancel windows** (when a dodge or combo can interrupt recovery) and **invincibility frames** (i-frames during a roll). Think of a musical score with exact beat counts: every swing has a crisp wind-up, strike, and follow-through that players can read and master.

## Why it exists
Vague float timers and always-on weapon colliders make combat feel sloppy and unreadable. Explicit frame data lets designers tune risk vs reward cleanly—fast jabs with low recovery vs slow, telegraphed heavy strikes.

## Where the name comes from
Comes from 60-FPS arcade fighting games where every move's timing table is measured in discrete simulation frames.

## When prompting AI
Provide explicit startup / active / recovery frame counts (at a fixed 60 Hz tick rate), state when the hitbox turns on and off, and specify cancel windows (such as dodge-canceling recovery on hit) plus i-frame ranges for dodges.
