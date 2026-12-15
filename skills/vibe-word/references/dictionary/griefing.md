---
term: "griefing"
slug: "griefing"
fields: ["game-design"]
topics: ["multiplayer", "player-behavior"]
level: "beginner"
short_definition: "Intentionally disrupting other players' enjoyment in an online game."
example_prompt: "Design a griefing mitigation in CoOpLobby.cs. Let owners remove players who repeatedly destroy shared builds and record the last ten confirmed actions."
vague_phrases: ["stop players from ruining co-op", "handle intentional team sabotage"]
ai_mistake: "An AI may punish every friendly-fire incident, including accidental hits during normal play."
related: ["degenerate-strategy", "playtest"]
sources:
  - title: "Wikipedia, Griefer"
    url: "https://en.wikipedia.org/wiki/Griefer"
    supports: "Describes players who deliberately disrupt others' play and dates the term to late-1990s online games such as Ultima Online"
status: reviewed
updated: 2026-12-15
---

## Explanation
A player might repeatedly block a teammate's exit just to delay them. It is like someone holding a door shut in a group task for the fun of watching people struggle.

## Why it exists
Shared worlds give players tools that affect other people. Those tools can be used against teammates or strangers, and automatic rules often cannot observe a player's intent directly.

## Where the name comes from
The word comes from causing grief, in the sense of giving someone grief. Wikipedia says players used it for online games by the late 1990s, in early MMOs such as Ultima Online. It does not say who coined it.

## When prompting AI
Describe the disruptive action, who it harms, and what evidence the game can observe. Separate repeatable patterns from single incidents when asking for a response rule.
