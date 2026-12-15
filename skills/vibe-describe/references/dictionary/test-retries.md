---
term: "test retries"
slug: test-retries
aliases: ["retry failed tests", "auto-retry tests"]
fields: ["testing-debugging", "deploy-ops"]
topics: ["test-reliability", "ci"]
level: intermediate
short_definition: "A runner setting that reruns a failed test several times and marks it passed if a later attempt succeeds."
example_prompt: "Set Playwright test retries to 2 only on CI in playwright.config.ts, and report any test that passed on retry as flaky in the summary. Do not use retries to hide a failing test I can fix."
vague_phrases:
  - "just rerun the failed tests"
  - "make CI retry automatically"
  - "the test passes if I run it again"
ai_mistake: "An AI turns on retries to get a green build and never fixes the flaky test, so the suite slowly gets worse."
related: ["flaky-test", "ci-cd", "race-condition", "test-isolation", "root-cause"]
sources:
  - title: "Playwright: Test retries"
    url: "https://playwright.dev/docs/test-retries"
    supports: "failing tests are retried until they pass or until the maximum number of retries; by default failing tests are not retried; useful when a test is flaky"
status: reviewed
updated: 2026-12-16
---

## Explanation
With retries on, a failed test is run again. If a later attempt passes, the test is counted as passing (some tools label it flaky).
It is like a referee who lets a player retake a penalty: the result changes, the problem remains.

## Why it exists
Some failures come from the environment, such as a slow machine or a busy network, and not from the code. Retries keep one of those from blocking a whole team.
But retries do not remove the cause. Used alone, they hide real flaky behavior and make the suite slower.

## Where the name comes from
A retry is an attempt again. The setting applies that to failing tests.
The cited page documents the feature but does not trace the name.

## When prompting AI
Say how many retries, where they apply (for example CI only), and that passes-after-retry must be reported as flaky.
Pair it with a request to find the root cause of each flaky test.
