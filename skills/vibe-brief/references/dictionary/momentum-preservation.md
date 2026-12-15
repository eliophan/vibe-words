---
term: "momentum preservation"
slug: "momentum-preservation"
fields: ["game-design"]
topics: ["movement", "physics"]
level: "intermediate"
short_definition: "Carrying some or all of an object's velocity through a move or a change in movement state."
example_prompt: "Add momentum preservation in PlayerMotor.cs so a jump from a 3 m/s lift carries its upward velocity for up to 80 ms after it stops."
vague_phrases: ["let the jump keep its speed", "carry the lift speed into the jump"]
ai_mistake: "An AI may reset velocity when switching from ride to jump, making movement feel like it hits a brake."
related: ["air-strafing", "input-buffering"]
sources:
  - title: "Maddy Thorson, Celeste and Forgiveness"
    url: "https://www.mattmakesgames.com/articles/celeste_and_forgiveness/index.html"
    supports: "Illustrates carrying a moving platform's momentum into a jump and retaining it briefly"
status: reviewed
updated: 2026-12-15
---

## Explanation
A character jumping off a fast lift can carry some of the lift's motion into the jump. It feels like stepping off a moving walkway and carrying that forward motion into the next step.

## Why it exists
Movement states often set velocity independently. If each one starts from a fixed speed, the transition throws away motion the player just built up or got from the world.

## Where the name comes from
The phrase describes preserving momentum through an event that could erase it. Game code often implements this by retaining velocity. The history of the phrase is undocumented in the source.

## When prompting AI
Specify which velocity components survive, when they expire, and whether there is a cap. Include a test for transitions at very low and high speeds.
