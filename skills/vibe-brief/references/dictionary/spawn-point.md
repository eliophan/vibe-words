---
term: "spawn point"
slug: "spawn-point"
fields: ["game-design"]
topics: ["level-design", "multiplayer"]
level: "beginner"
short_definition: "A location the game can use to place a newly created or returning character, enemy, or item."
example_prompt: "Add spawn points in Arena.tscn. Choose a point outside any enemy sightline when possible and test the fallback when every candidate is visible."
vague_phrases: ["set where players appear", "pick safe places for enemies to enter"]
ai_mistake: "An AI may choose a random location each time and place a character inside a wall or in direct view of an opponent."
related: ["sightlines", "ai-director", "procedural-generation"]
sources:
  - title: "Wikipedia, Glossary of video game terms"
    url: "https://en.wikipedia.org/wiki/Glossary_of_video_game_terms"
    supports: "Defines spawn and spawn point as places where players, enemies, or items are generated, and notes that designers choose spawn locations"
status: reviewed
updated: 2026-12-15
---

## Explanation
A game can bring a player back at one of several marked places on the map. It is like an actor entering a stage through one of its designated entrances.

## Why it exists
A spawn selects the first situation the new entity experiences. An arbitrary location may trap it in geometry or expose it to immediate attack before the player can respond.

## Where the name comes from
Spawn is the game verb for creating or placing an entity. A point is the location where it appears. The source documents the use, while the history of the combined phrase is undocumented.

## When prompting AI
Specify what may spawn there, when the point is eligible, and what to do if all candidates are blocked. Ask for a test with occupied points.
