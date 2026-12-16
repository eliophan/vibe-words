---
term: "server reconciliation"
slug: server-reconciliation
aliases: ["state reconciliation", "prediction correction"]
fields: [game-design]
topics: [multiplayer, networking, game-feel]
level: intermediate
short_definition: "Replaying unacknowledged local inputs on top of the server's latest authoritative state whenever a client-side prediction diverges."
example_prompt: "Implement server reconciliation by storing a ring buffer of unacknowledged inputs, snapping to the server's confirmed state on mismatch, replaying newer inputs, and smoothing small visual errors over 100ms."
vague_phrases:
  - "the player rubber-bands backward every second when the server sends position updates"
  - "fix multiplayer position snapping when client prediction disagrees with the server"
  - "replay pending inputs after receiving an authoritative server snapshot"
ai_mistake: "An AI overwrites the client's current position directly with an older server snapshot without replaying inputs sent during the round-trip, causing constant backward rubber-banding."
related: [client-side-prediction, entity-interpolation, netcode, rollback-netcode]
sources:
  - title: "Wikipedia — Client-side prediction"
    url: "https://en.wikipedia.org/wiki/Client-side_prediction"
    supports: "When the authoritative server's state differs from the client's local prediction, the client reconciles by applying the server state and re-simulating subsequent unacknowledged inputs."
updated: 2026-12-16
---

## Explanation
Server reconciliation keeps client-side prediction honest without yanking the player backward in time. When an authoritative server snapshot arrives acknowledging input `#42` while the client has already predicted up to `#47`, the client resets to the server's confirmed state at `#42`, discards `#1–42`, and immediately replays buffered inputs `#43–47` on top—smoothing any tiny residual visual offset over a few frames. Think of balancing a checkbook: when the bank statement arrives for Tuesday, you start from the bank's confirmed Tuesday balance and re-add Wednesday through Friday's receipts.

## Why it exists
A server snapshot always reflects the past (one half-round-trip ago). Naively overwriting the player's present position with that past snapshot makes the character stutter backward constantly, whereas reconciliation preserves smooth forward motion while staying synced with the server.

## Where the name comes from
Reconciliation means bringing two differing records—the client's prediction and the server's truth—back into agreement.

## When prompting AI
Ask for a bounded input history buffer indexed by sequence number, deterministic replay of unacknowledged inputs on mismatch, and visual error smoothing (lerping only the rendered mesh, not the physics capsule) for tiny corrections.
