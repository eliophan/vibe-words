---
term: "tick rate"
slug: "tick-rate"
fields: ["game-design", "backend-database"]
topics: ["multiplayer", "simulation"]
level: "intermediate"
short_definition: "The number of simulation updates a game server runs per second."
example_prompt: "Set ServerLoop.cs to a 60 Hz tick rate. Test 600 simulation steps in 10 seconds with clients rendering at 30 and 144 FPS."
vague_phrases: ["how often the server updates", "set the game's network simulation frequency"]
ai_mistake: "An AI may change the client render target or packet send rate instead of the server's simulation frequency."
related: ["frame-rate", "netcode", "favor-the-shooter"]
sources:
  - title: "Riot Games, Peeking into VALORANT's Netcode"
    url: "https://www.riotgames.com/en/news/peeking-valorants-netcode"
    supports: "Discusses simulation time steps and how 128-tick servers affect network gameplay"
status: reviewed
updated: 2026-12-15
---

## Explanation
A 60 Hz server aims to run 60 steps of game logic every second. It is like using a metronome to tell a group when to take each step.

## Why it exists
A multiplayer server needs a common cadence for advancing positions and checking actions. Larger intervals delay some decisions, while smaller intervals require more simulation work per second.

## Where the name comes from
A tick is one step of the simulation. The rate counts those steps over time. The history of the phrase is undocumented in the source.

## When prompting AI
Specify the intended simulation rate, the CPU budget, and the separate snapshot or packet rates if they differ. Measure actual server step timing under load.
