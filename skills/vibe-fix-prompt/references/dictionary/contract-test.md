---
term: "contract test"
slug: contract-test
aliases: ["consumer-driven contract test"]
fields: ["testing-debugging", "backend-database"]
topics: ["automated-testing", "integration"]
level: advanced
short_definition: "A test that checks that a test double behaves like the real external service it replaces, often run separately from the normal suite."
example_prompt: "Our tests use a fake Stripe client in tests/fakes/stripe.ts. Write a contract test that sends the same 3 requests to the fake and to the Stripe test API and fails if the responses differ in shape. Run it nightly, not on every commit."
vague_phrases:
  - "make sure our fake matches the real API"
  - "the mock passes but the real API fails"
  - "the third-party API changed and our tests did not notice"
ai_mistake: "An AI updates the mock until the tests pass, so the mock drifts from what the real service does."
related: ["test-double", "mock-test", "integration-test", "api-contract", "stub-test"]
sources:
  - title: "Martin Fowler: Contract Test"
    url: "https://martinfowler.com/bliki/ContractTest.html"
    supports: "test doubles raise the question of whether they match the real service; contract tests check the doubles return the same results as the external service; need not run in the regular pipeline"
status: reviewed
updated: 2026-12-16
---

## Explanation
You replace a slow or unreliable service with a fake in your tests. A contract test calls both the fake and the real service and checks that they answer the same way.
It is like checking that your practice dummy has the same size and weight as the real opponent.

## Why it exists
A fake is only a copy. When the real service changes, your fake stays the same, and your tests keep passing against something that no longer exists.
The failure then appears in production. A contract test finds the gap early and tells you to update the double and the code.

## Where the name comes from
The "contract" is the agreement between your code and the service about what requests and responses look like.
The cited Fowler page uses the term but does not trace its origin.

## When prompting AI
Name the fake, the real service or its test environment, and which responses must match.
Ask to run it on a schedule, since it calls a real service and is slower and less stable than unit tests.
