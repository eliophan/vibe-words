---
term: "assertion roulette"
slug: assertion-roulette
aliases: []
fields: ["testing-debugging"]
topics: ["test-design", "test-smells"]
level: intermediate
short_definition: "A test smell where one test has many assertions, so when it fails you cannot tell which check failed or why."
example_prompt: "tests/checkout.test.ts has assertion roulette: one test checks 12 fields and the failure only says \"expected true\". Split it into separate tests, or add a message to each assertion, so each failure names the field."
vague_phrases:
  - "the test failed but I can't tell which check"
  - "one giant test with lots of expects"
  - "the failure message is useless"
ai_mistake: "An AI packs many unrelated checks into one test and gives no failure messages, so a red test tells you almost nothing."
related: ["assertion", "unit-test", "fragile-test", "given-when-then", "code-smell"]
sources:
  - title: "xUnit Patterns: Assertion Roulette"
    url: "http://xunitpatterns.com/Assertion%20Roulette.html"
    supports: "it is hard to tell which of several assertions within the same test method caused a test failure"
status: reviewed
updated: 2026-12-16
---

## Explanation
One test makes a dozen checks in a row. One of them fails, and the report does not say which.
It is like a roulette wheel: you spin and see where the ball lands.

## Why it exists
When assertions share one test and have no descriptions, the failure output is the same for each of them. In CI, where you cannot rerun with a debugger, you lose the evidence you need.
The cause is putting many reasons to fail in one place.

## Where the name comes from
The name compares guessing which assertion failed to a game of roulette.
The cited xUnit Patterns page uses the name as a test smell but does not trace its origin.

## When prompting AI
Ask for one behavior per test, or a descriptive message on each assertion. Ask that a failure alone shows which value was wrong and what was expected.
