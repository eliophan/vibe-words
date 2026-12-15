---
term: unit test
slug: unit-test
aliases: [unit testing, component test]
fields: [testing-debugging, vibe-coding, backend-database, frontend-ui]
topics: [test-layers, automated-testing]
level: beginner
short_definition: An automated check that runs one small, isolated piece of code to verify its behavior.
example_prompt: "Write unit tests for calculateDiscount in src/pricing.ts covering 0%, 10%, 100%, and negative prices. Do not call the database; all tests must run under 50ms."
vague_phrases:
  - test just this one function
  - check this logic without starting the server
  - write fast tests for this helper
ai_mistake: Without being told to write a unit test, an AI often spins up a real database or HTTP server, making the test slow and hard to debug when it fails.
related: [test-double, test-pyramid, assertion, fixture, tdd]
confused_with:
  - slug: integration-test
    difference: A unit test checks one piece in isolation, while an integration test checks how multiple real pieces work together.
english_example: "The unit test for the date parser runs in two milliseconds because it touches no network or disk."
sources:
  - title: "Wikipedia: Unit testing"
    url: "https://en.wikipedia.org/wiki/Unit_testing"
    supports: "definition; 'unit tests' of individual units before integration in the 1964 Mercury project software"
  - title: "Martin Fowler: Test Pyramid"
    url: "https://martinfowler.com/bliki/TestPyramid.html"
    supports: "role of unit tests as the fast, numerous base layer of a test suite"
status: reviewed
updated: 2026-12-15
---

## Explanation
A unit test checks one small piece of code, usually a single function or class, on its own.
Anything outside that piece, like a database or an external API, is kept out or replaced with a fake version.
It is like testing a car's brake pedal on a workbench before bolting it into the car.

## Why it exists
When you only test a whole app at once, a failure tells you that something is broken, not where.
Running the full app is also slow, so developers stop running tests while they work.
Testing small pieces in isolation gives fast feedback in milliseconds and points straight to the exact function that broke.

## Where the name comes from
"Unit" comes from the idea of breaking a large program into small, separate building blocks.
Early software teams used the phrase "unit tests" by 1964 on NASA's Project Mercury, where each programmer's part was tested on its own before the parts were combined.

## Example
```ts
// Unit test for a pure function: no database, no network.
expect(calculateDiscount(100, 0.15)).toBe(85);
```

## When prompting AI
Say "unit test" and name the exact function, file, and cases to check.
Tell the AI what dependencies to avoid or replace with a test double, and keep the scope to pure logic so the suite stays fast.
