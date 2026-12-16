---
term: "client-side prediction"
slug: client-side-prediction
aliases: ["input prediction", "local prediction"]
fields: [game-design]
topics: [multiplayer, networking, game-feel]
level: intermediate
short_definition: "Simulating the local player's movement immediately on their own machine before the authoritative server confirms it, hiding network latency."
example_prompt: "Add client-side prediction to the multiplayer movement controller so pressing WASD moves the player instantly with zero input lag while tagging each input with a sequence number for server reconciliation."
vague_phrases:
  - "multiplayer movement feels sluggish and delayed by 100ms after every keypress"
  - "move the player immediately on their own screen without waiting for the server round-trip"
  - "make online character controls feel instant like offline single-player"
ai_mistake: "An AI waits for the server to echo back every movement packet before moving the local player, making controls feel unbearably laggy above 40ms ping."
related: [server-reconciliation, lag-compensation, entity-interpolation, netcode]
sources:
  - title: "Wikipedia — Client-side prediction"
    url: "https://en.wikipedia.org/wiki/Client-side_prediction"
    supports: "Client-side prediction lets the client react locally to player input immediately before the remote authoritative server acknowledges the update."
  - title: "Valve Developer Community — Source Multiplayer Networking"
    url: "https://developer.valvesoftware.com/wiki/Source_Multiplayer_Networking"
    supports: "Multiplayer shooters predict local player movement on the client using the same physics rules as the server to mask round-trip latency."
updated: 2026-12-16
---

## Explanation
Client-side prediction runs the exact same movement physics locally on the player's machine the millisecond a button is pressed, instead of waiting 50–150 ms for the server to confirm the move and send back a new coordinate. Each input is numbered and queued so if the server later disagrees, the client can smoothly correct itself via server reconciliation. Think of typing in a shared online document: letters appear under your cursor immediately while the server catches up a split second later.

## Why it exists
Waiting for a full network round-trip before reflecting local player movement makes fast action games feel like wading through mud. Local prediction preserves offline responsiveness while keeping the server authoritative against cheating.

## Where the name comes from
The client *predicts* what the server's authoritative state will be after applying the local player's inputs.

## When prompting AI
Ask the AI to share deterministic movement code between client and server, stamp every input packet with a monotonic sequence number, and pair prediction with server reconciliation so mispredictions replay cleanly without teleporting.
