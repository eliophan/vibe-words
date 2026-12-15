---
term: "hitbox"
slug: "hitbox"
fields: ["game-design"]
topics: ["combat", "collision"]
level: "beginner"
short_definition: "An invisible shape the game tests to decide whether an attack contacts a target."
example_prompt: "Draw the sword hitbox in CombatDebug.cs on active frames 5 through 9. Test contact against the target's hurtbox at the edge of its range."
vague_phrases: ["show the shape that decides if a hit lands", "match the attack range to the animation"]
ai_mistake: "An AI may use the entire character mesh as the damage shape and let the sword hit before its active frames."
related: ["bullet-magnetism", "hit-confirmation-shooter"]
sources:
  - title: "Wikipedia, Glossary of video game terms"
    url: "https://en.wikipedia.org/wiki/Glossary_of_video_game_terms"
    supports: "Documents hitbox as an attack region and the broader use for a region that can receive damage"
status: reviewed
updated: 2026-12-15
---

## Explanation
The game checks whether two simple shapes touch during an attack. It is like using a cardboard outline to mark where a moving door might bump something.

## Why it exists
Visible models often contain more detail than combat needs, and players need stable rules they can learn. Separate shapes make combat contact cheap to check and let designers tune it to what the animation communicates.

## Where the name comes from
Hit describes what the test helps decide. Box refers to the test shape, which can also be a capsule or another volume. The history of the term is undocumented in the source.

## When prompting AI
Say whether you mean the attack region, the target's damage-receiving region, or both. Name the active frames and ask for a debug overlay to inspect the shapes.
