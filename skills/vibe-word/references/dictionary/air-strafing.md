---
term: "air strafing"
slug: "air-strafing"
fields: ["game-design"]
topics: ["movement", "physics"]
level: "intermediate"
short_definition: "Steering or accelerating horizontally by using movement controls while airborne."
example_prompt: "Add air strafing in PlayerMotor.cs with a 7 m/s squared air acceleration cap and zero air braking when no key is held."
vague_phrases: ["let me steer after jumping", "let side input work in the air"]
ai_mistake: "An AI may set horizontal velocity to the stick direction immediately, removing the jump's existing speed."
related: ["momentum-preservation", "coyote-time"]
sources:
  - title: "injx, Strafing Theory"
    url: "https://www.artifexquake.com/?page_id=186"
    supports: "Explains how movement input and facing direction change airborne acceleration and velocity"
status: reviewed
updated: 2026-12-15
---

## Explanation
Movement input can bend the player's path during a jump. Think of a remote-controlled drone that keeps drifting sideways while you steer it toward a different point.

## Why it exists
A fully fixed jump path commits the player at takeoff, even when a moving platform or target changes after that moment. Giving airborne input some control lets the player correct the course.

## Where the name comes from
Strafing refers to sideways movement. Air places that input in the part of the move when the character is airborne. The history of the phrase is undocumented in the source.

## When prompting AI
Name the air acceleration, speed cap, and how inputs combine with the existing velocity. Test input reversal and release in midair.
