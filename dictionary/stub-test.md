---
term: "stub"
slug: stub-test
aliases: ["test stub"]
fields: ["testing-debugging"]
topics: ["automated-testing", "test-isolation"]
level: intermediate
short_definition: "A test replacement that returns a preset answer when the code under test calls it."
example_prompt: "Use a stub for the weather client in Forecast.test.tsx. Return 12 \u00b0C and verify that the page shows '12 \u00b0C' without calling the real API."
vague_phrases:
  - "make this dependency return a fixed reply"
  - "give the test a canned response"
ai_mistake: "An AI may use the real API and make the test depend on the current forecast or network."
related: ["test-double", "mock-test", "spy-test"]
sources:
  - title: "Martin Fowler, Test Double"
    url: "https://martinfowler.com/bliki/TestDouble.html"
    supports: "Describes stubs as test doubles that return canned answers."
status: draft
updated: 2026-12-15
---

## Explanation
A stub gives the code a predictable answer during a test. It is like a practice phone line that always plays the same recorded greeting. Each test can supply the answer it needs for its scenario.

## Why it exists
External services can change data or be unavailable, making their results hard to reproduce. They can also make uncommon conditions such as an empty response hard to arrange on purpose.

## Where the name comes from
In testing, Fowler uses stub for a substitute with prepared answers. The cited source does not document why the word was chosen.

## When prompting AI
Name the dependency and the exact response to return for each case. Specify the behavior you want to observe in the code receiving it.
