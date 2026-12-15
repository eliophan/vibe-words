---
term: "matcher"
slug: matcher
aliases: ["matchers", "assertion matcher"]
fields: ["testing-debugging"]
topics: ["automated-testing", "test-design"]
level: beginner
short_definition: "A function in a test library, such as toBe or toEqual, that compares a value with what you expect and reports a clear failure."
example_prompt: "In tests/total.test.ts, use the right matcher: toEqual for the order object and toBeCloseTo(19.99, 2) for the price, not toBe. The tests must fail with a readable diff if the values differ."
vague_phrases:
  - "check that the value is what I expect"
  - "the test says expected something but I can't read it"
  - "compare two objects in a test"
ai_mistake: "An AI uses toBe on objects or floats, which fails for equal-looking values, or toBeTruthy on everything, which hides what was wrong."
related: ["assertion", "unit-test", "assertion-roulette", "snapshot-test", "expected-behavior"]
sources:
  - title: "Jest: Using Matchers"
    url: "https://jestjs.io/docs/using-matchers"
    supports: "expect returns an expectation object; matchers like toBe and toEqual compare values; toBe uses Object.is for exact equality, toEqual for object values"
status: reviewed
updated: 2026-12-16
---

## Explanation
In a test you write `expect(value)` and then a matcher, for example `.toBe(4)`. The matcher decides whether the value is right and prints a useful message if not.
It is like a gauge with a label: it tells you what it was checking and what it found.

## Why it exists
A plain true/false check says only that something failed. A matcher knows what kind of comparison was meant, such as exact equality, deep equality, or close to a number, and can show the difference.
Picking the wrong matcher gives false failures or tests that cannot fail.

## Where the name comes from
A matcher tests whether a value matches what you expect.
The cited Jest page defines the word for its API; it does not say who first used it.

## When prompting AI
Name the matcher you want per check, such as toEqual for objects or toBeCloseTo for decimals, and avoid vague ones like toBeTruthy.
Ask for failure messages that show actual and expected values.
