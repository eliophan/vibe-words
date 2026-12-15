---
term: SOLID
slug: solid
aliases: [SOLID principles]
fields: [vibe-coding, backend-database]
topics: [software-design, object-oriented]
level: intermediate
short_definition: Five object-oriented design principles that help keep code easy to understand, change and extend.
example_prompt: "Review PaymentProcessor against the SOLID principles. List each violation by letter (S, O, L, I, D) with the line number and a one-line fix. Do not change code yet."
vague_phrases:
  - make the code clean and extensible
  - follow good design principles
  - the class is a mess
ai_mistake: Told only to "use SOLID", an AI may split simple code into many tiny interfaces and classes, making it harder to read without making it easier to change.
related: [single-responsibility-principle, dependency-inversion, coupling, cohesion]
english_example: "The review comment said the switch statement violates the open-closed part of SOLID."
sources:
  - title: "Wikipedia: SOLID"
    url: "https://en.wikipedia.org/wiki/SOLID"
    supports: "five principles; introduced by Robert C. Martin in his 2000 paper Design Principles and Design Patterns; acronym coined around 2004 by Michael Feathers"
status: reviewed
updated: 2026-12-15
---

## Explanation
S means single responsibility, and O means open for extension and closed for modification. L means Liskov substitution, so a subtype must keep the promises made by its parent type. I means interface segregation, so callers depend only on operations they need, and D means dependency inversion, so policy and implementation details depend on abstractions.
They work like a building code that tells you what to check while leaving you free to choose the layout.

## Why it exists
Software changes constantly. Code that is tangled makes every change risky: you touch one thing and three others break. Wikipedia describes the principles as a response to "software rot" in object-oriented design.
The root problem is rigid, fragile design. Each principle targets one way that parts of a program become too tightly bound to each other.

## Where the name comes from
Robert C. Martin introduced the principles in his 2000 paper "Design Principles and Design Patterns", which discussed software rot.
Wikipedia credits Michael Feathers with coining the acronym around 2004. Each letter stands for one of the five principles.

## When prompting AI
Ask for a specific letter instead of the whole acronym ("check only for dependency inversion").
Ask for a review before changes, and say "only split code if the change you want would otherwise be hard".
