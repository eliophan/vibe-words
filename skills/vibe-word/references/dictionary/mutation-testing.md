---
term: mutation testing
slug: mutation-testing
aliases: [mutation test, mutation analysis]
fields: [testing-debugging, backend-database, vibe-coding]
topics: [test-quality, metrics]
level: advanced
short_definition: Automatically injecting small deliberate faults into source code to check whether the test suite catches them.
example_prompt: "Run Stryker mutation testing on src/pricing/discount.ts, list any surviving mutants, and add unit tests to kill them until the mutation score is above 90%."
vague_phrases:
  - check if our tests would actually fail when code breaks
  - test the tests by breaking the code on purpose
  - find weak tests that pass even with bugs
ai_mistake: Asked to verify test quality, an AI usually checks only line coverage and misses tests that execute code without asserting anything that would catch a flipped `>` or deleted `if` condition.
related: [assertion, unit-test, edge-case]
confused_with:
  - slug: code-coverage
    difference: Mutation testing checks whether tests fail when small bugs are injected into the code, while code coverage only checks whether lines were executed.
english_example: "Line coverage was 98%, but mutation testing showed 30% of mutants survived because our assertions were too loose."
sources:
  - title: "Wikipedia: Mutation testing"
    url: "https://en.wikipedia.org/wiki/Mutation_testing"
    supports: "definition; mutants and killing mutants; proposed by Richard Lipton in 1971, published by DeMillo, Lipton, and Sayward, and first tool built by Timothy Budd in 1980"
status: reviewed
updated: 2026-12-15
---

## Explanation
Mutation testing tests your tests by making tiny, automatic changes to your code—such as flipping `>` to `>=`, changing `+` to `-`, or removing a condition—and re-running the test suite.
Each altered version is called a **mutant**: if a test fails, the mutant is **killed** (good); if all tests still pass, the mutant **survived** (meaning your tests missed that bug).
It is like hiding a fake security breach during a fire drill to see if the alarms actually go off.

## Why it exists
A test suite can reach 100% code coverage and still be nearly useless if its assertions are weak or missing.
Because coverage only checks that a line ran, it cannot tell you whether your tests actually verify the line's behavior.
Mutation testing directly measures bug-catching power by proving whether small faults in your logic cause tests to fail.

## Where the name comes from
"Mutation" means a small change. Each changed copy of the code is called a "mutant". The cited source does not explain who chose the name.
Richard Lipton proposed the technique as a student in 1971, Richard DeMillo, Lipton, and Frederick Sayward published it, and Timothy Budd built the first mutation testing tool in his 1980 Yale PhD work.

## When prompting AI
Ask the AI to run mutation testing (with a tool like Stryker for JavaScript/TypeScript or mutmut for Python) on critical, small business-logic files rather than the whole repo, because it is CPU-intensive.
Paste the surviving mutants into the prompt and ask for targeted assertions that kill each one.
