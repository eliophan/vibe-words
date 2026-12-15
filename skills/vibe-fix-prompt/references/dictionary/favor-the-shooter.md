---
term: "favor the shooter"
slug: "favor-the-shooter"
aliases: ["favour the shooter"]
fields: ["game-design"]
topics: ["multiplayer", "lag-compensation"]
level: "advanced"
short_definition: "A hit policy that judges a shot against the target position the shooter saw when they fired."
example_prompt: "Favor the shooter in HitResolver.cs with at most 120 ms of rewind. Test shots fired just before a target reaches cover."
vague_phrases: ["count the shot I saw land", "make hits work when ping is high"]
ai_mistake: "An AI may check only the target's current server position and reject a shot that looked clear to the shooter."
related: ["hitbox", "tick-rate", "netcode"]
sources:
  - title: "Riot Games, Peeking into VALORANT's Netcode"
    url: "https://www.riotgames.com/en/news/peeking-valorants-netcode"
    supports: "Explains checking a shot against what the shooter saw and bounding server rewind"
status: reviewed
updated: 2026-12-15
---

## Explanation
The server checks historical positions so it can judge the shot from the shooter's view. It is like a referee using the camera frame from when the ball left the player's hand.

## Why it exists
Packets take time to travel, so the shooter and target see different moments of the match. Rewind gives the shooter a consistent aim target, while a rewind cap limits how far behind cover the target can appear to get hit.

## Where the name comes from
The wording describes whose view gets priority when the two views disagree. The history of the phrase is undocumented in the source.

## When prompting AI
Give the AI a rewind limit and say which server-owned state to rewind. Include a test where a high-latency shot falls outside the limit.
