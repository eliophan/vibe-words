---
term: "characterization test"
slug: characterization-test
aliases: ["golden master test", "golden master testing"]
fields: ["testing-debugging", "vibe-coding"]
topics: ["legacy-code", "automated-testing"]
level: advanced
short_definition: "A test that records what existing code does today, right or wrong, so you can change it later without altering its behavior by accident."
example_prompt: "Before refactoring src/legacy/pricing.js, write characterization tests: call calcPrice() with 15 representative inputs, record the current outputs as expected values, and do not fix any behavior that looks wrong."
vague_phrases:
  - "lock in what the old code does before I change it"
  - "I don't know what this old function should return"
  - "make sure the refactor doesn't change anything"
ai_mistake: "An AI writes tests for what it thinks the code should do, then edits the code to match, which changes behavior while claiming a refactor."
related: ["regression-test", "refactoring", "snapshot-test", "unit-test", "expected-behavior"]
sources:
  - title: "Wikipedia: Characterization test"
    url: "https://en.wikipedia.org/wiki/Characterization_test"
    supports: "describes actual behavior of existing software to protect legacy code against unintended changes; also called Golden Master Testing; term coined by Michael Feathers"
status: reviewed
updated: 2026-12-16
---

## Explanation
You run old code on a set of inputs and write down what it returns. Those results become the expected values in the tests.
It is like taking photos of a room before moving the furniture, so you can put it back exactly.

## Why it exists
Old code often has no tests and no written rules, so nobody knows what it is supposed to do. Changing it then risks breaking behavior that someone relies on.
A normal test starts from a spec. Here there is no spec, so the code itself is the reference, and the tests protect it while you improve the inside.

## Where the name comes from
The test characterizes, meaning describes, what the code actually does.
The cited page says the term was coined by Michael Feathers and that it is also called golden master testing.

## When prompting AI
Say "characterization test" so the AI records current behavior and does not judge it. Tell it to list oddities it finds instead of fixing them.
Ask for inputs that cover the main branches and edge cases, then do the refactor in a separate step.
