---
term: "focused test"
slug: focused-test
aliases: ["test.only", "it.only", "fit"]
fields: ["testing-debugging"]
topics: ["test-reliability", "automated-testing"]
level: beginner
short_definition: "A test marked so that only it runs in its file or suite, which silently skips all the others."
example_prompt: "CI shows only 1 test ran in tests/cart.spec.ts. Find any test.only or it.only left in the repo, remove it, and add a lint rule or CI flag (forbidOnly) that fails the build if one is committed."
vague_phrases:
  - "only one test is running"
  - "the other tests are being skipped"
  - "CI is green but most tests did not run"
ai_mistake: "An AI adds test.only to run one test while debugging and leaves it in, so the rest of the suite is skipped and CI stays green."
related: ["silent-failure", "ci-cd", "lint-check", "smoke-test", "verify-empirically"]
sources:
  - title: "Vitest: Test API reference"
    url: "https://vitest.dev/api/"
    supports: "the only option and test.only alias run this test as the only one in a suite; skip and todo options also exist"
status: reviewed
updated: 2026-12-16
---

## Explanation
You mark one test with `.only`. The runner then runs that test and skips the others in the same file or suite.
It is like spotlighting one actor: everyone else on stage goes dark.

## Why it exists
When you debug a single test, running the whole suite is slow and noisy, so a way to run just one is useful.
The danger is leaving the mark in. The suite then reports success while most checks never ran, which is a silent failure.

## Where the name comes from
The test is focused, meaning set apart as the only one in view.
The cited Vitest page documents the option as `only` and does not trace the name.

## When prompting AI
Ask the AI to remove any focused tests before finishing, and to report how many tests ran against the expected total.
Ask for a CI setting that fails the build when a focused test is present.
