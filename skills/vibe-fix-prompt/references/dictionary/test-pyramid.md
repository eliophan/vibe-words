---
term: test pyramid
slug: test-pyramid
aliases: [testing pyramid]
fields: [testing-debugging, vibe-coding]
topics: [test-layers, test-strategy]
level: beginner
short_definition: A guide for balancing a test suite with many fast unit tests, fewer integration tests, and only a few end-to-end tests.
example_prompt: "Plan a test pyramid for our billing feature: put tax and discount math in unit tests, Stripe webhook persistence in integration tests, and one Playwright E2E test for checkout."
vague_phrases:
  - how many unit tests vs browser tests should we write
  - our test suite is too slow because everything uses a browser
  - what kind of tests should I add for this feature
ai_mistake: Without a test strategy, an AI often writes only unit tests that miss wiring bugs, or only heavy browser tests that take minutes to run and break on every UI tweak.
related: [unit-test, integration-test, end-to-end-test, flaky-test]
english_example: "Our suite was an inverted test pyramid: 200 slow Selenium tests and almost no unit tests."
sources:
  - title: "Martin Fowler: Practical Test Pyramid"
    url: "https://martinfowler.com/articles/practical-test-pyramid.html"
    supports: "Cohn's three layers: unit, service, and UI tests"
  - title: "Martin Fowler: Test Pyramid"
    url: "https://martinfowler.com/bliki/TestPyramid.html"
    supports: "many more low-level tests than UI tests; Cohn's 2003–04 drawing and 2009 book; the ice-cream-cone anti-pattern"
status: reviewed
updated: 2026-12-15
---

## Explanation
The test pyramid is a rule of thumb for deciding how many tests to write at each level.
The wide base holds many fast, cheap unit tests; the middle holds fewer integration tests; the narrow top holds a small number of slow end-to-end tests.
It works like a food pyramid: you eat mostly the healthy, everyday base and keep the expensive, heavy top layer small.

## Why it exists
High-level tests through a real UI are slow to run, costly to maintain, and break easily when unrelated UI details change.
If a team puts most of its checks at the top, CI becomes slow and flaky, and developers stop trusting or running the suite.
Pushing logic checks down to unit tests keeps feedback fast while reserving end-to-end tests for the few user journeys that matter most.

## Where the name comes from
Mike Cohn first drew the idea in conversation with Lisa Crispin in 2003–04 and described it at a Scrum gathering in 2004.
His 2009 book *Succeeding with Agile* calls it the "Test Automation Pyramid", with three layers from bottom to top: unit tests, service tests, and user interface tests.
The triangle shows that higher tests are slower and more expensive, so you want fewer of them.

## When prompting AI
Mention "test pyramid" when asking an AI to design tests for a new feature.
Ask it to place pure logic in unit tests, database or API contracts in integration tests, and only the main happy path in end-to-end tests.
