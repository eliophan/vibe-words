---
term: "invisible tutorial"
slug: "invisible-tutorial"
fields: ["game-design"]
topics: ["onboarding", "level-design"]
level: "beginner"
short_definition: "Teaching a game mechanic through the situations players encounter in ordinary play."
example_prompt: "Design an invisible tutorial in FirstRoom.tscn. Introduce the wall jump with a safe recovery floor and require it at the exit."
vague_phrases: ["teach the move without a popup", "make the level show how the controls work"]
ai_mistake: "An AI may add a modal explanation while leaving the first practice attempt dangerous or unclear."
related: ["visual-weenies", "playtest"]
sources:
  - title: "Game Developer, How Miyamoto built Super Mario Bros.' legendary World 1-1"
    url: "https://www.gamedeveloper.com/design/how-miyamoto-built-i-super-mario-bros-i-legendary-world-1-1"
    supports: "Describes a level arranged to teach mechanics through encounters instead of instructions"
status: reviewed
updated: 2026-12-15
---

## Explanation
A safe ledge can make a player try a jump before a later gap asks them to use it. It is like figuring out a push door from its flat metal plate.

## Why it exists
A player reading instructions may have no situation in which to apply them yet. A designed encounter gives the player a reason to try the action, a result they can see, and a chance to repeat it.

## Where the name comes from
Tutorial describes the lesson. Invisible describes teaching through the level itself, so the lesson feels like play. The history of the phrase is undocumented in the source.

## When prompting AI
Name the mechanic, where the player first tries it safely, what feedback they get, and where they must use it alone. Verify that new players discover the action during a playtest.
