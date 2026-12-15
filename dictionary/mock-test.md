---
term: "mock"
slug: mock-test
aliases: ["mock object"]
fields: ["testing-debugging"]
topics: ["automated-testing", "test-isolation"]
level: intermediate
short_definition: "A test replacement with expectations about how the code under test should call it."
example_prompt: "Use a mock payment client in checkout.test.ts. Require one call to charge with 2500 cents and the current order ID."
vague_phrases:
  - "replace the dependency and check how it's used"
  - "expect this call without making a real payment"
ai_mistake: "An AI may return a canned success value and miss that checkout calls charge twice."
related: ["test-double", "stub-test", "spy-test"]
confused_with:
  - slug: test-double
    difference: A mock is one kind of test double that checks expected calls, while test double is the umbrella term for any test stand-in.
  - slug: stub-test
    difference: A mock verifies expected calls, while a stub only returns canned answers without enforcing call expectations.
  - slug: spy-test
    difference: A mock enforces pre-programmed call expectations, while a spy records calls so the test can inspect them afterward.
sources:
  - title: "Martin Fowler, Test Double"
    url: "https://martinfowler.com/bliki/TestDouble.html"
    supports: "Defines mocks as test doubles with expectations about calls."
status: reviewed
updated: 2026-12-15
---

## Explanation
A mock stands in for a dependency and checks expected interactions. It is like a rehearsal partner who checks whether you gave the agreed cue at the right time. Testing libraries sometimes use the word more broadly for any replacement they create.

## Why it exists
The final result can look correct even after the code calls a dependency too often or with the wrong arguments. Real network calls can make those interaction checks slow, costly, or difficult to reproduce.

## Where the name comes from
Mock means an imitation. Martin Fowler's 2006 summary of Gerard Meszaros's test-double vocabulary uses mock for a double pre-programmed with call expectations; the cited page does not document the earlier origin of the word.

## When prompting AI
State the call, argument, and count that matter. Give the return value if the tested code also needs a response to continue.
