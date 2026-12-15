---
term: "given-when-then"
slug: given-when-then
aliases: ["Given When Then", "GWT"]
fields: ["testing-debugging", "vibe-coding"]
topics: ["test-design", "behavior-driven-development"]
level: intermediate
short_definition: "A way to write a test or requirement in three parts: the starting situation, the action, and the expected result."
example_prompt: "Write the tests for the coupon rules in tests/coupon.test.ts in given-when-then style: Given a cart of 100 with code SAVE10, When checkout runs, Then the total is 90. Add one scenario for an expired code."
vague_phrases:
  - "write the test as a scenario"
  - "describe what should happen step by step"
  - "start with this state, then do this, then expect that"
ai_mistake: "An AI writes one long test that mixes setup, several actions and many checks, so a failure does not say which behavior broke."
related: ["acceptance-criteria", "unit-test", "tdd", "fixture", "assertion", "expected-behavior"]
english_example: "Given a logged-out user, when they open /account, then they are sent to /login."
sources:
  - title: "Martin Fowler: Given When Then"
    url: "https://martinfowler.com/bliki/GivenWhenThen.html"
    supports: "style of representing tests; developed by Daniel Terhorst-North and Chris Matts as part of Behavior-Driven Development; given sets up state, when is the action, then is the expected outcome"
status: reviewed
updated: 2026-12-16
---

## Explanation
Given sets up the situation. When is the one action. Then is what you expect afterward.
It reads like a short story: given a locked door, when I turn the key, then the door opens.

## Why it exists
A vague test says "checkout works" and leaves the reader to guess the state and the pass condition. When it fails, nobody knows what was supposed to happen.
Splitting a scenario into the same three parts forces each test to name its starting state, one action and its expected result.
It also lets non-programmers read the scenario.

## Where the name comes from
The three words are the three parts of the scenario.
The cited Fowler page says the style was developed by Daniel Terhorst-North and Chris Matts as part of Behavior-Driven Development, and credits Ivan Moore for inspiration.

## Example
```text
Given a cart worth 100 and the code SAVE10
When the user checks out
Then the total is 90
```

## When prompting AI
Ask for scenarios in this style and give concrete numbers in each part. Ask for one "When" per scenario so each test has one reason to fail.
Use it to turn acceptance criteria into tests before the AI writes the code.
