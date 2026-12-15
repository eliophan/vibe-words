---
term: composition over inheritance
slug: composition-over-inheritance
aliases: [favor composition over inheritance, composite reuse principle]
fields: [vibe-coding, game-design, backend-database]
topics: [software-design, object-oriented]
level: intermediate
short_definition: A design guideline that favors combining objects to reuse behavior over adding behavior through a parent class.
example_prompt: "Enemy extends Flyer extends Shooter is breaking. Refactor with composition over inheritance: give Enemy a movement component and a weapon component that I can swap per enemy type."
vague_phrases:
  - the class hierarchy is a mess
  - I need a mix of two parent classes
  - changing the base class broke every subclass
ai_mistake: Asked to add a new variant, an AI usually adds another subclass or a flag on the parent, making the hierarchy deeper instead of splitting out reusable parts.
related: [coupling, encapsulation, solid, abstraction]
english_example: "We switched to composition over inheritance so any unit can combine walking, flying and shooting."
sources:
  - title: "Wikipedia: Composition over inheritance"
    url: "https://en.wikipedia.org/wiki/Composition_over_inheritance"
    supports: "definition; code reuse without inheritance; discussed in the book Design Patterns (1994); game-object example"
status: reviewed
updated: 2026-12-15
---

## Explanation
A robot can have a movement component and a weapon component. Like building with Lego bricks, you can reuse the same part in several combinations.

## Why it exists
Subclasses depend on the behavior of their parents, so some parent changes can affect many subclasses. If new objects need different combinations of the same behaviors, a class hierarchy can require extra subclasses or duplicated code. Separate components let you combine those behaviors as needed.

## Where the name comes from
The phrase says to prefer *composition* (an object that contains other objects) over *inheritance* (a class that extends another).
Wikipedia notes that inheritance and composition usually work hand in hand, as discussed in the book *Design Patterns* (1994).
The sources I opened do not document who first used this exact slogan, so its exact origin is not given here.

## Example
```ts
class Enemy {
  constructor(private move: Movement, private weapon: Weapon) {}
}
new Enemy(new Fly(), new Laser());
```

## When prompting AI
Name the parts you want ("Movement and Weapon components") and how they are swapped (passed to the constructor).
Ask the AI to remove the deep subclasses, not only add new ones.
