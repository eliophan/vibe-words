---
term: dependency inversion
slug: dependency-inversion
aliases: [dependency inversion principle, DIP]
fields: [vibe-coding, backend-database]
topics: [software-design, object-oriented]
level: advanced
short_definition: "A design rule where business rules and implementation details depend on shared abstractions that stay independent of those details."
example_prompt: "OrderService imports the Postgres client directly. Apply the dependency inversion principle: define an OrderStore interface in the domain layer and make the Postgres code implement it."
vague_phrases:
  - business logic depends on the database
  - I can't swap the database
  - the core imports the framework
ai_mistake: Asked to decouple code, an AI may add an interface in the same file as the concrete class, so the dependency arrow still points from policy code to details.
related: [dependency-injection, inversion-of-control, solid, abstraction, repository-pattern]
confused_with:
  - slug: dependency-injection
    difference: Dependency inversion is a design rule about which way imports point; dependency injection is a technique for passing objects in at run time.
  - slug: inversion-of-control
    difference: Dependency inversion concerns what the source code depends on. Inversion of control concerns who makes a decision such as when to call a handler.
english_example: "The domain layer defines the interface, so the dependency is inverted: the database code depends on the domain, not the other way."
sources:
  - title: "Wikipedia: Dependency inversion principle"
    url: "https://en.wikipedia.org/wiki/Dependency_inversion_principle"
    supports: "statement of the principle; postulated by Robert C. Martin, 1996 article in the C++ Report"
status: reviewed
updated: 2026-12-15
---

## Explanation
Important code (business rules) should not import unimportant details (a particular database or HTTP library).
Instead, the important code defines an interface it needs, and the detail code implements that interface.
Like a wall socket standard: the house defines the socket shape, and every lamp maker adapts to it, not the reverse.

## Why it exists
When order rules import a particular database client, changing the client can force changes to the rules and make tests harder to isolate. Put the contract where the rules can use it on its own. The database code implements that contract, even though the rules still call it at run time.

## Where the name comes from
Wikipedia says the principle was postulated by Robert C. Martin and described in several publications, including a June 1996 article in the C++ Report called "The Dependency Inversion Principle".
"Inversion" refers to turning around the usual direction of dependency: from high-level depends on low-level, to both depend on abstractions.

## When prompting AI
Say who owns the interface ("defined in the domain layer, implemented in the infra layer").
Ask the AI to show the import direction, so you can check that the domain no longer imports infrastructure.
