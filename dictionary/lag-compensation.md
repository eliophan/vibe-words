---
term: "lag compensation"
slug: lag-compensation
aliases: ["server rewind", "hitbox rewind"]
fields: [game-design]
topics: [multiplayer, networking, combat]
level: intermediate
short_definition: "Rewinding server hitboxes back to the shooter's exact latency-adjusted timestamp when evaluating a shot so aiming directly at moving targets feels fair."
example_prompt: "Add server-side lag compensation storing 250ms of player hitbox history so incoming hitscan shots rewind targets to the shooter's tick timestamp, capped at a 200ms maximum rewind window."
vague_phrases:
  - "my crosshair is directly on the running enemy yet shots keep missing online"
  - "rewind enemy positions on the server to match what the shooter saw on their screen"
  - "players keep getting shot right after ducking behind a wall because of high-ping opponents"
ai_mistake: "An AI trusts the client to report 'I hit player B' (opening trivial aimbot/kill-anyone cheats) instead of rewinding authoritative hitboxes on the server."
related: [client-side-prediction, entity-interpolation, hitbox, netcode]
sources:
  - title: "Valve Developer Community — Source Multiplayer Networking"
    url: "https://developer.valvesoftware.com/wiki/Source_Multiplayer_Networking"
    supports: "Lag compensation stores a short history of player positions on the server and temporarily rewinds hitboxes to the shooter's render time to validate hits accurately."
updated: 2026-12-16
---

## Explanation
Lag compensation keeps a short rolling history (typically 200–300 ms) of every player's hitbox positions on the server. When a player with 80 ms ping fires a shot, the server temporarily rewinds all other players back to where they stood on that shooter's screen at the moment of the click, runs the raycast against those historical hitboxes, and immediately restores the present state. Think of a referee checking instant replay from the exact millisecond the trigger was pulled instead of where the players ran a tenth of a second later.

## Why it exists
Without lag compensation, every player with non-zero ping has to guess and aim ahead of moving targets by an amount proportional to their latency—making shooting feel broken and inconsistent across connections.

## Where the name comes from
Literally compensating for network lag so aiming directly at what you see on screen registers fairly.

## When prompting AI
Require server-authoritative hitbox history (never client-reported hit claims), cap the maximum rewind window (for example 150–200 ms so extreme-ping players cannot shoot people far behind cover), and account for interpolation delay alongside half round-trip time.
