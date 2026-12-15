---
term: TDD
slug: tdd
aliases: [test-driven development]
fields: [testing-debugging, vibe-coding]
topics: [development-workflow, automated-testing]
level: intermediate
short_definition: A coding workflow where you write a failing test first, write the minimum code to pass it, then clean up the code.
example_prompt: "Build parseCronExpression in src/cron.ts using TDD: first add one failing test in src/cron.test.ts and run it to confirm it fails, then implement only enough code to pass, then refactor."
vague_phrases:
  - write the tests before the code
  - make a failing test first then fix it
  - red green refactor
ai_mistake: Asked to "use TDD", an AI often writes the full implementation and all tests in one go, skipping the failing-test step that proves each test can actually catch a bug.
related: [unit-test, assertion, regression-test, verify-empirically]
english_example: "With TDD, we knew the test was valid because we watched it fail before writing the fix."
sources:
  - title: "Wikipedia: Test-driven development"
    url: "https://en.wikipedia.org/wiki/Test-driven_development"
    supports: "definition; red-green-refactor; Beck credited with developing or 'rediscovering' TDD; his 2012 account of the output-tape origin"
status: reviewed
updated: 2026-12-15
---

## Explanation
TDD stands for Test-Driven Development, a short repeating loop often called red-green-refactor.
First you write a small test for a behavior that does not exist yet and watch it fail (red), then you write the simplest code that makes it pass (green), then you tidy the code while keeping the test green (refactor).
It is like drawing a target on the wall before throwing the dart so you cannot pretend wherever the dart landed was the bullseye.

## Why it exists
When you write tests after the code, it is easy to test what the code happens to do rather than what it should do, or to write a test that passes even when the code is broken.
Writing the failing test first makes you decide the behavior and interface before coding, and shows the test can catch the missing behavior.
It also keeps each change small, so a new bug shows up soon after you write it.

## Where the name comes from
Kent Beck is credited with developing or "rediscovering" TDD, which grew from the test-first practice of extreme programming, begun in 1999.
He described it in his book *Test-Driven Development by Example*.
In 2012 Beck explained "rediscovering": an old programming book said to type the output tape you expect, then program until the real output matches.

## When prompting AI
Ask the AI to work in strict TDD steps: write one failing test, run the test command to show the failure, then write the minimal code to make it pass.
Require it to stop and show the failing output first, because AI agents otherwise tend to generate the tests and implementation together.
