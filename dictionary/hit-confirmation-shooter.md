---
term: "hit confirmation"
slug: "hit-confirmation-shooter"
sense: "shooter feedback"
aliases: ["hit feedback"]
fields: ["game-design"]
topics: ["combat", "feedback"]
level: "beginner"
short_definition: "A sound, mark, or other cue that tells a player their attack landed."
example_prompt: "Add hit confirmation in CombatHud.cs. Play a 70 ms marker only after confirmed damage and test that misses stay quiet."
vague_phrases: ["tell me when my bullet hits", "add feedback when I land a shot"]
ai_mistake: "An AI may show the marker on every trigger pull, including shots that miss."
related: ["favor-the-shooter", "audio-prioritization"]
sources:
  - title: "Wikipedia, Glossary of video game terms"
    url: "https://en.wikipedia.org/wiki/Glossary_of_video_game_terms"
    supports: "Describes the hit marker as visual feedback after a landed hit"
status: reviewed
updated: 2026-12-15
---

## Explanation
A short sound or crosshair flash can tell a player that a shot landed. It works like the beep at a checkout scanner that tells you the item was read.

## Why it exists
Damage can be applied far away, behind visual effects, or after a network delay. A clear cue closes the gap between what the game resolved and what the player could see.

## Where the name comes from
The cue confirms a hit. A visual version is called a hit marker. The history of the broader phrase is undocumented in the source.

## When prompting AI
Name the event that authorizes the cue and say how it differs for an ordinary hit, a blocked hit, and a kill.
