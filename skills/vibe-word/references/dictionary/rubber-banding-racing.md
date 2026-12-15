---
term: "rubber banding"
slug: "rubber-banding-racing"
sense: "race catch-up"
aliases: ["rubber-banding"]
fields: ["game-design"]
topics: ["dynamic-difficulty", "driving"]
level: "intermediate"
short_definition: "Adjusting a race to reduce the gap between leading and trailing competitors."
example_prompt: "Add rubber banding to RivalPace.cs. Give CPU rivals at most a 4% speed bonus when they trail the player by more than 100 meters."
vague_phrases: ["keep the field close", "help racers who fall too far behind"]
ai_mistake: "An AI may teleport trailing cars forward, making the catch-up effect obvious and breaking nearby traffic."
related: ["ai-director", "drift-forgiveness"]
sources:
  - title: "Wikipedia, Glossary of video game terms"
    url: "https://en.wikipedia.org/wiki/Glossary_of_video_game_terms"
    supports: "Describes racing catch-up adjustments and the image of a stretched rubber band"
status: reviewed
updated: 2026-12-15
---

## Explanation
The game can give a trailing rival a small speed boost so the pack stays close. Picture two toy cars joined by an elastic band that pulls tighter as they separate.

## Why it exists
Racing gaps can grow after every mistake. Once competitors are far apart, a race with many entrants can feel like driving alone. A bounded adjustment keeps some pressure from nearby rivals.

## Where the name comes from
The name likens competitors to objects joined by a rubber band. As the gap stretches, the adjustment acts to pull them together.

## When prompting AI
Specify who gets assistance, when it starts, its cap, and when it fades. Test that a skilled player can still open a lead.
