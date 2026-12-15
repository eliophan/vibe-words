---
term: "bullet magnetism"
slug: "bullet-magnetism"
fields: ["game-design"]
topics: ["aim-assist", "combat"]
level: "intermediate"
short_definition: "Aim assistance that lets a shot land on a target slightly outside the player's exact aim."
example_prompt: "Add bullet magnetism to PracticeRifle.cs with a 2-degree cone and test that a target behind cover cannot be selected."
vague_phrases: ["help shots that barely miss", "make aiming a little more forgiving"]
ai_mistake: "An AI may move the player's crosshair toward an enemy when the desired change is to shot resolution."
related: ["hitbox", "hit-confirmation-shooter"]
sources:
  - title: "Destiny 2 Wiki, Aim Assistance"
    url: "https://d2.destinygamewiki.com/wiki/Aim_Assistance"
    supports: "Distinguishes bullet path correction from reticle magnetism"
status: reviewed
updated: 2026-12-15
---

## Explanation
A near miss can be counted as a hit when a target falls inside a small angle around the shot. It feels like a ball rolling just close enough to a cup for the slope to guide it in.

## Why it exists
A small aiming error can cost an entire shot. In games built around fast movement, a limited tolerance can make aiming feel consistent while leaving players responsible for lining up their shots.

## Where the name comes from
A bullet appears to be drawn toward a target, much as a magnet draws metal. The history of the phrase is undocumented in the source.

## When prompting AI
Specify the angle, distance, line-of-sight check, and target selection rule. Ask the AI to keep camera movement independent of this shot adjustment.
