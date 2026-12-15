---
term: "solitary test"
slug: solitary-test
aliases: ["solitary unit test"]
fields: ["testing-debugging"]
topics: ["test-design", "test-isolation"]
level: advanced
short_definition: "A unit test that replaces collaborators of the code under test with test doubles, so only that one unit runs."
example_prompt: "Write a solitary test for Order.price() in src/order.ts: replace Product and Customer with test doubles so a bug in those classes cannot fail this test."
vague_phrases:
  - "test this class on its own"
  - "mock everything it depends on"
  - "do not use the real dependencies in the test"
ai_mistake: "An AI mocks every dependency by default, so the tests pass while the real objects no longer work together."
related: ["unit-test", "test-double", "mock-test", "stub-test", "integration-test"]
confused_with:
  - slug: sociable-test
    difference: "A solitary test replaces the collaborators with doubles; a sociable test uses the real ones."
sources:
  - title: "Martin Fowler: Unit Test"
    url: "https://martinfowler.com/bliki/UnitTest.html"
    supports: "solitary versus sociable unit tests; solitary tests use test doubles for collaborators so a fault elsewhere does not fail the test; Jay Fields came up with the terms"
status: reviewed
updated: 2026-12-16
---

## Explanation
A solitary test checks one unit alone. Everything it talks to is replaced with a stand-in.
It is like testing one engine on a bench, with fake wheels attached.

## Why it exists
If a unit test uses real collaborators, a bug in any of them can fail it, and the failure does not point at the unit you meant to test.
Solitary tests make the failure local. The cost is that doubles can differ from the real thing, so some integration tests are still needed.

## Where the name comes from
"Solitary" means working alone, contrasting with "sociable" tests that use real collaborators.
The cited Fowler page credits Jay Fields with coming up with the terms "solitary" and "sociable", though it does not give a date.

## When prompting AI
State which style you want per test. Say which collaborators to replace and why, and ask for at least one sociable or integration test so the real parts are also checked.
