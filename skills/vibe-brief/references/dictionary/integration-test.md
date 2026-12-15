---
term: integration test
slug: integration-test
aliases: [integration testing]
fields: [testing-debugging, backend-database, vibe-coding, frontend-ui]
topics: [test-layers, automated-testing]
level: beginner
short_definition: A test that runs several real parts of a system together to verify they communicate and work as one.
example_prompt: "Add an integration test in tests/orders.int.test.ts that sends POST /orders through the real router and writes to a test Postgres database, then asserts the row exists."
vague_phrases:
  - test that the API actually talks to the database
  - make sure these two services work together
  - test the real modules instead of mocks
ai_mistake: Asked to "test the order service", an AI often mocks the database and hides SQL errors, broken schemas, or mismatched field names.
related: [test-pyramid, fixture, test-double]
confused_with:
  - slug: unit-test
    difference: An integration test wires real components together, while a unit test isolates one piece from its dependencies.
  - slug: end-to-end-test
    difference: An integration test checks a specific boundary like API-to-database, while an end-to-end test drives the whole product from a user's view.
english_example: "All the unit tests passed, but the integration test caught a mismatched column name in Postgres."
sources:
  - title: "Wikipedia: Integration testing"
    url: "https://en.wikipedia.org/wiki/Integration_testing"
    supports: "definition; focus on interactions and data exchange between combined modules"
  - title: "Martin Fowler: Practical Test Pyramid"
    url: "https://martinfowler.com/articles/practical-test-pyramid.html"
    supports: "role of integration tests between unit tests and UI end-to-end tests"
status: reviewed
updated: 2026-12-15
---

## Explanation
An integration test connects two or more real parts of your software and checks that they work together.
For example, it might send a real HTTP request through your API handler to a real test database.
It is like checking that a plug actually fits the wall socket, not just checking the plug and the socket in separate rooms.

## Why it exists
Two components can each pass their own unit tests and still fail when joined.
One might expect a string while the other sends a number, a SQL query might fail on a real database constraint, or a config wire might be missing.
Mocks reflect what you assume the other side does. Running the real parts together checks whether that assumption holds.

## Where the name comes from
"Integration" comes from the everyday word for combining separate parts into a whole.
In software engineering, the term contrasts testing modules after they are combined with testing each module alone; its exact first coinage is not documented.

## When prompting AI
Say "integration test" and name the exact boundary you want tested, such as "API controller to test Postgres" or "checkout service to local Stripe mock server".
Tell the AI which dependencies stay real and how to reset state between runs so tests do not interfere with each other.
