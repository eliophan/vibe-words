---
term: "test isolation"
slug: test-isolation
aliases: ["isolated tests", "independent tests"]
fields: ["testing-debugging", "backend-database", "frontend-ui"]
topics: ["test-reliability", "test-design"]
level: intermediate
short_definition: "Making each test run from a clean state of its own, so one test cannot affect another through shared data or order."
example_prompt: "Tests in tests/orders.spec.ts pass alone but fail together. Apply test isolation: a fresh database transaction per test and no shared module variables. Then run them in random order 10 times and show all pass."
vague_phrases:
  - "the test passes alone but fails with the others"
  - "tests depend on the order they run in"
  - "one test breaks the next one"
ai_mistake: "An AI reuses one shared object or login across tests to save time, so a change made in one test breaks the next."
related: ["fixture", "flaky-test", "test-double", "race-condition", "seed-data", "test-retries"]
sources:
  - title: "Playwright: Isolation"
    url: "https://playwright.dev/docs/browser-contexts"
    supports: "each test runs in an isolated clean-slate browser context with its own storage and cookies; isolation improves reproducibility and prevents cascading failures"
status: reviewed
updated: 2026-12-16
---

## Explanation
Each test starts from a clean state and leaves nothing behind. It does not depend on any other test having run first.
It is like a hotel room reset between guests: the next guest cannot find the last guest's things.

## Why it exists
Tests that share state, such as a database row, a login, or a global variable, depend on the order they run in. Then one failure causes many, and a test passes alone but fails in the suite.
The cause is hidden coupling between tests. A clean slate per test removes it.

## Where the name comes from
"Isolation" means being kept separate. Test isolation keeps tests separate from each other.
The cited Playwright page uses the term for its browser contexts; it does not trace the word's history.

## When prompting AI
Say what must be reset between tests, such as the database, cookies or files, and ask to run the suite in random order to prove it.
If a test needs a long setup, ask for a fixture that builds a fresh copy.
