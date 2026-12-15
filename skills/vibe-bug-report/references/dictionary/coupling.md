---
term: coupling
slug: coupling
aliases: []
fields: [vibe-coding, backend-database, frontend-ui]
topics: [software-design, modularity]
level: intermediate
short_definition: How strongly parts of a program depend on each other.
example_prompt: "ReportGenerator reads fields directly from the Order database row. Reduce the coupling: have it accept a plain ReportInput object instead, so changing the Order table will not touch it."
vague_phrases:
  - a small change breaks many files
  - everything depends on everything
  - I can't change one part without the others
ai_mistake: To finish quickly, an AI often reaches into another module's internals or shares global state, which creates tight coupling that nobody sees until a change breaks it.
related: [cohesion, encapsulation, dependency-injection, abstraction]
confused_with:
  - slug: cohesion
    difference: Coupling measures how much separate modules depend on each other; cohesion measures how well things inside one module belong together.
english_example: "Tight coupling between the UI and the API shape makes every backend change a frontend change."
sources:
  - title: "Wikipedia: Coupling (computer programming)"
    url: "https://en.wikipedia.org/wiki/Coupling_(computer_programming)"
    supports: "definition: degree of interdependence between software modules; coupling and cohesion invented by Larry Constantine in the late 1960s; published 1974 and 1979"
status: reviewed
updated: 2026-12-15
---

## Explanation
Coupling is how tightly two parts are tied together.
Two train cars joined by a rigid bar must move together. Cars joined by a simple hook can be separated and rearranged.
Low (loose) coupling is usually what you want: you can change one part without the other noticing.

## Why it exists
Modules often need to work together. When one relies on another's internal data, exact format, or call order, a local change can force coordinated edits. Naming those dependencies helps you decide which ones to reduce.

## Where the name comes from
Coupling is an ordinary engineering word for joining two things. Wikipedia says the software measures of coupling and cohesion were invented by Larry Constantine in the late 1960s as part of structured design.
They were published in the 1974 article by Stevens, Myers and Constantine and in the 1979 book by Yourdon and Constantine, and then became standard terms.

## When prompting AI
Say which direction to reduce ("the UI must not know the database column names") and what the boundary should be (an interface, a DTO, an event).
Ask the AI to list the imports between the two modules before and after.
