---
term: "playtest"
slug: "playtest"
fields: ["game-design", "testing-debugging"]
topics: ["testing", "design-research"]
level: "beginner"
short_definition: "Watching people play a game or prototype to learn where its design succeeds or breaks down."
example_prompt: "Plan a playtest for Room01 with five first-time platformer players. Record time to the first wall jump and where each player gets stuck."
vague_phrases: ["see where new players get stuck", "watch someone try the first level"]
ai_mistake: "An AI may suggest automated collision checks alone and miss whether a new player understands the jump cue."
related: ["invisible-tutorial", "game-feel", "softlock"]
sources:
  - title: "Wikipedia, Playtest"
    url: "https://en.wikipedia.org/wiki/Playtest"
    supports: "Describes observing intended players using a game to identify design problems and gather feedback"
status: reviewed
updated: 2026-12-15
---

## Explanation
A designer watches a player try a build and records what they actually do. It is like watching someone assemble furniture from your instructions before changing the instructions.

## Why it exists
Designers already know the rules and intended route, which makes it easy for them to overlook information new players need. Observing play exposes those gaps while the design can still change.

## Where the name comes from
Play is what the participant does. Test is the designer's attempt to learn from that play. The history of the compound is undocumented in the source.

## When prompting AI
Give the AI the research question, player profile, build, and observations to record. Ask for tasks that let players reveal confusion without an instructor giving away the solution.
