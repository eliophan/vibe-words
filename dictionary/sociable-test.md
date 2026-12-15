---
term: "sociable test"
slug: sociable-test
aliases: ["sociable unit test"]
fields: ["testing-debugging"]
topics: ["test-design", "test-isolation"]
level: advanced
short_definition: "A unit test that lets the code under test use its real collaborators instead of replacing them with test doubles."
example_prompt: "Write a sociable test for Order.price() in src/order.ts using the real Product and Customer classes, with plain objects as data. Do not use mocks, so the test also catches a broken Customer discount."
vague_phrases:
  - "test it with the real classes"
  - "no mocks in this test"
  - "test the unit together with its helpers"
ai_mistake: "An AI adds mocks to every test out of habit, hiding bugs in how real classes work together."
related: ["unit-test", "integration-test", "test-double", "mock-test", "test-pyramid"]
confused_with:
  - slug: solitary-test
    difference: "A sociable test uses the real collaborators; a solitary test replaces them with doubles."
sources:
  - title: "Martin Fowler: Unit Test"
    url: "https://martinfowler.com/bliki/UnitTest.html"
    supports: "sociable unit tests use real collaborators; difference from solitary tests; Jay Fields came up with the terms solitary and sociable"
status: reviewed
updated: 2026-12-16
---

## Explanation
A sociable test lets the unit talk to the real objects around it. It still tests a small piece, but that piece has its real neighbours.
It is like testing a player with the real team on the field.

## Why it exists
Doubles can be wrong, and wiring many of them makes tests long and tied to how the code is built inside. Using real collaborators tests the actual behavior and survives refactoring better.
The cost is that a bug in a collaborator can fail the test, so failures can point at more than one place.

## Where the name comes from
"Sociable" means the unit mixes with others. It contrasts with "solitary".
The cited Fowler page credits Jay Fields with coming up with the terms "solitary" and "sociable", though it does not give a date.

## When prompting AI
Say "sociable test" and "no mocks" so the AI uses real objects. Name the one or two real services or boundaries that should still be replaced, such as the network or the clock.
