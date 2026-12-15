---
term: "sightlines"
slug: "sightlines"
aliases: ["sightline"]
fields: ["game-design"]
topics: ["level-design", "visibility"]
level: "beginner"
short_definition: "Unobstructed lines along which a player can see a point in the level."
example_prompt: "Review sightlines in Market.blockout from both spawn points. Block direct views into the opposing spawn for the first 5 meters of each route."
vague_phrases: ["check who can see whom", "check the view from this corner"]
ai_mistake: "An AI may measure distance between positions without checking whether walls block the view at player eye height."
related: ["visual-weenies", "silhouette-readability", "spawn-point"]
sources:
  - title: "The Level Design Book, Cover"
    url: "https://book.leveldesignbook.com/process/combat/cover"
    supports: "Defines cover in terms of blocking sightlines and shows how sightlines change around corners"
status: reviewed
updated: 2026-12-15
---

## Explanation
A doorway can let someone see the far end of a hall while a corner blocks the same view one step away. Looking through an open doorway at home works the same way.

## Why it exists
Small geometry changes decide when players discover landmarks or become exposed to opponents. The floor plan alone hides these changes because it shows routes without showing what players can see from them.

## Where the name comes from
The word combines sight with line. A sightline connects the viewer to a point they can see. The history of this game-design use is undocumented in the source.

## When prompting AI
Give the AI eye height, viewer locations, target points, and which obstructions matter. Check each approach at the moment visibility first opens.
