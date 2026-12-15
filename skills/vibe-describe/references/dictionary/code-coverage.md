---
term: code coverage
slug: code-coverage
aliases: [test coverage]
fields: [testing-debugging, vibe-coding]
topics: [test-quality, metrics]
level: beginner
short_definition: The percentage of a program's lines, branches, or functions that run when a test suite executes.
example_prompt: "Run the test suite with code coverage on src/billing/ and list every uncovered branch in error handling so we can add tests for them."
vague_phrases:
  - how much of our code is tested
  - find untested lines in this folder
  - check which branches have no tests
ai_mistake: Asked to "reach 100% code coverage", an AI often writes weak tests that execute lines without asserting meaningful outcomes, inflating the percentage while missing real bugs.
related: [unit-test, assertion, edge-case]
confused_with:
  - slug: mutation-testing
    difference: Code coverage measures which lines ran during tests, while mutation testing checks whether those tests fail when the code is changed.
english_example: "Branch code coverage on the payment module is 62%, leaving most refund paths untested."
sources:
  - title: "Wikipedia: Code coverage"
    url: "https://en.wikipedia.org/wiki/Code_coverage"
    supports: "definition; metrics (statements, subroutines, branches); earliest published reference by Miller and Maloney in Communications of the ACM in 1963"
status: reviewed
updated: 2026-12-15
---

## Explanation
Code coverage measures how much of your source code was actually executed when your tests ran, usually shown as a percentage of lines, functions, or `if`/`else` branches.
It tells you where your tests definitely did *not* look, not whether the tests checked the right things.
It is like a highlighter showing which pages of a book you opened, without proving you understood what you read.

## Why it exists
As a codebase grows, it is easy to forget entire error paths, fallback branches, or newly added modules.
Without a measurement, teams only guess where blind spots live.
Coverage reports map out completely untested code so you can focus testing effort on risky paths that have never been exercised at all.

## Where the name comes from
"Coverage" borrows the everyday sense of how much area something reaches or blankets.
In software engineering, the earliest published reference to systematic test coverage appeared in a 1963 *Communications of the ACM* paper by Joan C. Miller and Clifford J. Maloney.

## When prompting AI
Ask for "branch code coverage" on specific files rather than demanding a blanket 100% score across the whole repository.
Tell the AI to inspect the uncovered branches and write tests with real assertions for risky edge cases, not filler tests just to bump the number.
